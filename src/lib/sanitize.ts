/**
 * Dependency-free text sanitisation and escaping.
 *
 * Kept separate from `lib/security.ts` (which needs the request/`ApiError`
 * machinery) so that client components can import these helpers without pulling
 * the server runtime — Redis, Prisma and the rest — into the browser bundle.
 *
 * Prisma parameterises every query, so SQL injection is not the concern here.
 * These functions keep stored content free of markup that could later be rendered
 * unescaped, in a page or an email template.
 */

/** Strips all HTML from user-supplied text and truncates it. */
export function sanitizeText(input: string, maxLength = 5_000): string {
  return input
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/\u0000/g, "")
    .trim()
    .slice(0, maxLength);
}

const ALLOWED_TAGS = new Set([
  "p", "br", "strong", "b", "em", "i", "u", "s", "ul", "ol", "li",
  "h2", "h3", "h4", "blockquote", "a", "figure", "figcaption", "img", "hr", "code", "pre",
]);

const ALLOWED_ATTRS: Record<string, Set<string>> = {
  a: new Set(["href", "title", "target", "rel"]),
  img: new Set(["src", "alt", "width", "height", "loading"]),
};

/**
 * Allow-list sanitiser for rich text from the blog editor.
 *
 * Runs on the server before persisting, and again on read, so content that
 * predates the editor (or was inserted directly into the database) is still safe
 * to render.
 */
export function sanitizeRichText(html: string, maxLength = 200_000): string {
  const withoutDangerous = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");

  const cleaned = withoutDangerous.replace(
    /<\/?([a-zA-Z0-9-]+)((?:\s+[^>]*)?)\/?>/g,
    (match, rawTag: string, rawAttrs: string) => {
      const tag = rawTag.toLowerCase();
      if (!ALLOWED_TAGS.has(tag)) return "";
      if (match.startsWith("</")) return `</${tag}>`;

      const allowed = ALLOWED_ATTRS[tag];
      if (!allowed) return `<${tag}>`;

      const attrs: string[] = [];
      const attrPattern = /([a-zA-Z-]+)\s*=\s*("([^"]*)"|'([^']*)')/g;
      let attr: RegExpExecArray | null;

      while ((attr = attrPattern.exec(rawAttrs)) !== null) {
        const name = attr[1]!.toLowerCase();
        const value = attr[3] ?? attr[4] ?? "";
        if (!allowed.has(name)) continue;
        // Block javascript:/data: URLs, which would survive tag filtering.
        if ((name === "href" || name === "src") && !isSafeUrl(value)) continue;
        attrs.push(`${name}="${escapeHtml(value)}"`);
      }

      if (tag === "a" && attrs.some((entry) => entry.startsWith('target="'))) {
        attrs.push('rel="noopener noreferrer"');
      }

      return `<${tag}${attrs.length ? ` ${attrs.join(" ")}` : ""}>`;
    },
  );

  return cleaned.slice(0, maxLength);
}

export function isSafeUrl(value: string): boolean {
  const trimmed = value.trim().toLowerCase();
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return true;
  return /^https?:\/\//.test(trimmed) || trimmed.startsWith("mailto:") || trimmed.startsWith("tel:");
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Normalises a `next=` redirect target so it can never point off-site — the
 * classic open-redirect vector on a sign-in page.
 */
export function safeRedirectPath(
  value: string | null | undefined,
  fallback = "/dashboard",
): string {
  if (!value) return fallback;
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  if (value.includes("\\") || value.includes("\n")) return fallback;
  return value;
}

/** Masks an email for display in logs and confirmation screens. */
export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return "•••";
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}${"•".repeat(Math.max(3, local.length - visible.length))}@${domain}`;
}

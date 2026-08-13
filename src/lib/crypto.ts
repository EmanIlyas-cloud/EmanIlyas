import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  randomInt,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";

/**
 * Symmetric encryption and token helpers.
 *
 * AES-256-GCM protects data at rest that the app must be able to read back (2FA
 * secrets, clinical notes). The key comes from `ENCRYPTION_KEY`; when absent in
 * development one is derived from `AUTH_SECRET` so the app still runs, but
 * production must set a dedicated key.
 */

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12;

/**
 * Version marker for the ciphertext envelope.
 *
 * Must not contain the `.` separator used between the envelope's parts, or
 * parsing on the way back in would mis-split the payload.
 */
const PREFIX = "encv1";

let cachedKey: Buffer | null = null;

function encryptionKey(): Buffer {
  if (cachedKey) return cachedKey;

  const raw = process.env.ENCRYPTION_KEY;
  if (raw) {
    const decoded = Buffer.from(raw, "base64");
    // Accept a passphrase of any size by stretching it, so a mis-sized key is
    // not a hard failure at runtime.
    cachedKey =
      decoded.length === 32 ? decoded : scryptSync(raw, "maison-esthetique-encryption", 32);
    return cachedKey;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("ENCRYPTION_KEY must be set in production.");
  }

  cachedKey = scryptSync(
    process.env.AUTH_SECRET ?? "development-only-secret",
    "maison-esthetique-dev",
    32,
  );
  return cachedKey;
}

/** Encrypts a UTF-8 string to `encv1.<iv>.<tag>.<ciphertext>` (base64url parts). */
export function encrypt(plaintext: string): string {
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv(ALGORITHM, encryptionKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return [
    PREFIX,
    iv.toString("base64url"),
    tag.toString("base64url"),
    ciphertext.toString("base64url"),
  ].join(".");
}

/** Inverse of `encrypt`. Returns null for malformed or tampered payloads. */
export function decrypt(payload: string): string | null {
  if (!payload.startsWith(`${PREFIX}.`)) return null;

  const parts = payload.split(".");
  if (parts.length !== 4) return null;

  const [, ivPart, tagPart, dataPart] = parts;
  // An empty ciphertext is legitimate — it is what encrypting "" produces — so
  // only a missing part counts as malformed.
  if (!ivPart || !tagPart || dataPart === undefined) return null;

  try {
    const decipher = createDecipheriv(ALGORITHM, encryptionKey(), Buffer.from(ivPart, "base64url"));
    decipher.setAuthTag(Buffer.from(tagPart, "base64url"));
    return Buffer.concat([
      decipher.update(Buffer.from(dataPart, "base64url")),
      decipher.final(),
    ]).toString("utf8");
  } catch {
    return null;
  }
}

/** Transparently handles values written before encryption was enabled. */
export function decryptOrPassthrough(value: string | null | undefined): string | null {
  if (!value) return null;
  if (!value.startsWith(`${PREFIX}.`)) return value;
  return decrypt(value);
}

/** URL-safe random token for verification and reset links. */
export function randomToken(bytes = 32): string {
  return randomBytes(bytes).toString("base64url");
}

/** Numeric OTP for 2FA fallbacks and phone confirmation. */
export function randomCode(digits = 6): string {
  return String(randomInt(0, 10 ** digits)).padStart(digits, "0");
}

/**
 * Tokens are stored hashed so a database leak cannot be replayed. SHA-256 is
 * sufficient because the token itself is high-entropy random.
 */
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function constantTimeEquals(a: string, b: string): boolean {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  if (bufferA.length !== bufferB.length) return false;
  return timingSafeEqual(bufferA, bufferB);
}

/** Deterministic, non-reversible id for anonymous visitors (analytics, chat). */
export function fingerprint(...parts: (string | undefined | null)[]): string {
  return createHash("sha256").update(parts.filter(Boolean).join("|")).digest("hex").slice(0, 32);
}

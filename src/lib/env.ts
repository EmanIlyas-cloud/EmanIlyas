import { z } from "zod";

/**
 * Environment contract.
 *
 * Every third-party integration is optional so the platform boots and renders
 * with nothing but a `DATABASE_URL` and an `AUTH_SECRET`. Each integration module
 * checks its own feature flag (see `isFeatureEnabled`) and degrades to a safe
 * local behaviour when credentials are absent — which keeps local development,
 * CI and preview deployments working without secrets.
 */

const optionalString = z.string().trim().min(1).optional().catch(undefined);

const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  DATABASE_URL: z.string().min(1).default("postgresql://postgres:postgres@localhost:5432/maison"),
  DIRECT_DATABASE_URL: optionalString,

  AUTH_SECRET: z.string().min(1).default("development-only-secret-change-me-in-production"),
  AUTH_URL: optionalString,
  AUTH_TRUST_HOST: optionalString,

  GOOGLE_CLIENT_ID: optionalString,
  GOOGLE_CLIENT_SECRET: optionalString,

  REDIS_URL: optionalString,

  RESEND_API_KEY: optionalString,
  EMAIL_FROM: z.string().default("Maison Esthétique <hello@maison-esthetique.com>"),
  EMAIL_REPLY_TO: optionalString,

  STRIPE_SECRET_KEY: optionalString,
  STRIPE_WEBHOOK_SECRET: optionalString,

  CLOUDINARY_CLOUD_NAME: optionalString,
  CLOUDINARY_API_KEY: optionalString,
  CLOUDINARY_API_SECRET: optionalString,

  UPLOADTHING_TOKEN: optionalString,

  OPENAI_API_KEY: optionalString,
  OPENAI_MODEL: z.string().default("gpt-4o-mini"),
  OPENAI_BASE_URL: z.string().default("https://api.openai.com/v1"),

  TWILIO_ACCOUNT_SID: optionalString,
  TWILIO_AUTH_TOKEN: optionalString,
  TWILIO_FROM_NUMBER: optionalString,

  ENCRYPTION_KEY: optionalString,
  CRON_SECRET: optionalString,

  SENTRY_DSN: optionalString,
  SENTRY_ORG: optionalString,
  SENTRY_PROJECT: optionalString,

  SEED_ADMIN_EMAIL: z.string().default("admin@maison-esthetique.com"),
  SEED_ADMIN_PASSWORD: z.string().default("Maison!Admin2024"),
});

const clientSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().default("http://localhost:3000"),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: optionalString,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: optionalString,
  NEXT_PUBLIC_SENTRY_DSN: optionalString,
  NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: optionalString,
  NEXT_PUBLIC_WHATSAPP_NUMBER: z.string().default("15551234567"),
});

/**
 * `process.env` is destructured explicitly: Next.js only inlines `NEXT_PUBLIC_*`
 * values at build time when they are referenced statically.
 */
const rawClient = {
  NEXT_PUBLIC_SITE_URL:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN,
  NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
};

export const clientEnv = clientSchema.parse(rawClient);

let cachedServerEnv: z.infer<typeof serverSchema> | null = null;

/** Server-only environment, parsed lazily so client bundles never touch it. */
export function serverEnv(): z.infer<typeof serverSchema> {
  if (cachedServerEnv) return cachedServerEnv;

  const parsed = serverSchema.safeParse(process.env);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(`Invalid server environment variables:\n${issues}`);
  }

  cachedServerEnv = parsed.data;
  return cachedServerEnv;
}

export type FeatureFlag =
  | "stripe"
  | "email"
  | "redis"
  | "cloudinary"
  | "uploadthing"
  | "ai"
  | "sms"
  | "googleOAuth"
  | "maps"
  | "analytics";

/** Whether an integration has enough configuration to be used. */
export function isFeatureEnabled(flag: FeatureFlag): boolean {
  const e = process.env;
  switch (flag) {
    case "stripe":
      return Boolean(e.STRIPE_SECRET_KEY);
    case "email":
      return Boolean(e.RESEND_API_KEY);
    case "redis":
      return Boolean(e.REDIS_URL);
    case "cloudinary":
      return Boolean(e.CLOUDINARY_CLOUD_NAME && e.CLOUDINARY_API_KEY && e.CLOUDINARY_API_SECRET);
    case "uploadthing":
      return Boolean(e.UPLOADTHING_TOKEN);
    case "ai":
      return Boolean(e.OPENAI_API_KEY);
    case "sms":
      return Boolean(e.TWILIO_ACCOUNT_SID && e.TWILIO_AUTH_TOKEN && e.TWILIO_FROM_NUMBER);
    case "googleOAuth":
      return Boolean(e.GOOGLE_CLIENT_ID && e.GOOGLE_CLIENT_SECRET);
    case "maps":
      return Boolean(e.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);
    case "analytics":
      return Boolean(e.NEXT_PUBLIC_GA_MEASUREMENT_ID);
    default:
      return false;
  }
}

export const isProduction = process.env.NODE_ENV === "production";
export const isDevelopment = process.env.NODE_ENV === "development";

import { PrismaClient } from "@/generated/prisma";
import { isProduction } from "@/lib/env";

/**
 * A single PrismaClient per process. Next.js hot-reloads modules in development,
 * which would otherwise open a new pool on every edit until the database refuses
 * connections.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient({ log: isProduction ? ["error"] : ["error", "warn"] });

if (!isProduction) globalForPrisma.prisma = prisma;

export type { Prisma } from "@/generated/prisma";
export {
  AppointmentStatus,
  ChatRole,
  ContentStatus,
  LeadStatus,
  MessageStatus,
  ModerationStatus,
  NotificationType,
  PaymentStatus,
  Role,
  SubscriptionStatus,
  TokenType,
  TreatmentCategory,
  UserStatus,
} from "@/generated/prisma";

/**
 * Runs a database read, returning `fallback` if it throws.
 *
 * Public pages use this so that an unmigrated or briefly unreachable database
 * degrades to curated fallback content instead of a 500 — the marketing site
 * stays up through a database incident.
 */
export async function safeQuery<T>(
  run: () => Promise<T>,
  fallback: T,
  context = "query",
): Promise<T> {
  try {
    return await run();
  } catch (error) {
    console.error(`[db] ${context} failed, using fallback:`, error);
    return fallback;
  }
}

/** True when the configured database is reachable. */
export async function isDatabaseReachable(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

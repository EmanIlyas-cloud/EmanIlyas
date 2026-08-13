import { z } from "zod";

/**
 * Single source of truth for input validation.
 *
 * Every schema here is used by both the client form (via `zodResolver`) and the
 * route handler, so the browser and the server can never disagree about what is
 * valid — and a tampered client cannot bypass a rule.
 */

const email = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .max(254, "That email is too long.")
  .email("Enter a valid email address.")
  .transform((value) => value.toLowerCase());

const password = z
  .string()
  .min(10, "Use at least 10 characters.")
  .max(128, "Passwords cannot exceed 128 characters.")
  .regex(/[a-z]/, "Include a lowercase letter.")
  .regex(/[A-Z]/, "Include an uppercase letter.")
  .regex(/\d/, "Include a number.");

const name = z
  .string()
  .trim()
  .min(2, "Please enter your name.")
  .max(80, "That name is too long.")
  .regex(
    /^[\p{L}\p{M}\s'’.-]+$/u,
    "Names may only contain letters, spaces, apostrophes and hyphens.",
  );

const phone = z
  .string()
  .trim()
  .min(7, "Enter a contactable phone number.")
  .max(24, "That phone number is too long.")
  .regex(/^[+()\d\s.-]+$/, "Phone numbers may only contain digits and + ( ) - . characters.");

const optionalPhone = z
  .union([phone, z.literal("")])
  .optional()
  .transform((value) => (value ? value : undefined));

/** Hidden field: humans never fill it, naive bots always do. */
const honeypot = z.string().max(0, "Unexpected input.").optional().or(z.literal(""));

// ---------------------------------------------------------------------------
// Authentication
// ---------------------------------------------------------------------------

export const registerSchema = z
  .object({
    name,
    email,
    phone: optionalPhone,
    password,
    confirmPassword: z.string(),
    acceptTerms: z.literal(true, { message: "Please accept the terms to continue." }),
    marketingOptIn: z.boolean().default(false),
    company: honeypot,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
  totp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter the 6-digit code.")
    .optional()
    .or(z.literal("")),
  remember: z.boolean().default(true),
});

export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z
  .object({
    token: z.string().min(10, "This reset link is not valid."),
    password,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password."),
    password,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const twoFactorEnableSchema = z.object({
  secret: z.string().min(16, "Restart the setup to get a fresh secret."),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter the 6-digit code from your authenticator."),
});

export const twoFactorDisableSchema = z.object({
  password: z.string().min(1, "Confirm your password to continue."),
});

// ---------------------------------------------------------------------------
// Booking
// ---------------------------------------------------------------------------

export const bookingSchema = z.object({
  treatmentId: z.string().min(1, "Choose a treatment."),
  doctorId: z.string().min(1, "Choose a practitioner."),
  startsAt: z.string().datetime({ message: "Choose an appointment time." }),
  firstName: name,
  lastName: name,
  email,
  phone,
  dateOfBirth: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD.")
    .optional()
    .or(z.literal("")),
  concerns: z.array(z.string().max(60)).max(8).default([]),
  notes: z.string().trim().max(1_500, "Please keep notes under 1500 characters.").optional(),
  consent: z.literal(true, { message: "Consent is required before we can treat you." }),
  marketingOptIn: z.boolean().default(false),
  company: honeypot,
});

export const cancelAppointmentSchema = z.object({
  appointmentId: z.string().min(1),
  reason: z.string().trim().max(300).optional(),
});

export const availabilityQuerySchema = z.object({
  doctorId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD."),
  days: z.coerce.number().int().min(1).max(42).default(14),
  durationMinutes: z.coerce.number().int().min(15).max(480).default(60),
});

// ---------------------------------------------------------------------------
// Engagement
// ---------------------------------------------------------------------------

export const contactSchema = z.object({
  name,
  email,
  phone: optionalPhone,
  subject: z.string().trim().min(3, "Add a subject.").max(140),
  message: z.string().trim().min(20, "Tell us a little more (at least 20 characters).").max(3_000),
  consent: z.literal(true, { message: "Please accept the privacy policy." }),
  company: honeypot,
});

export const newsletterSchema = z.object({
  email,
  name: z.union([name, z.literal("")]).optional(),
  source: z.string().max(40).default("website"),
  company: honeypot,
});

export const reviewSchema = z.object({
  rating: z.coerce.number().int().min(1, "Choose a rating.").max(5),
  title: z.string().trim().max(120).optional(),
  body: z.string().trim().min(30, "Please write at least 30 characters.").max(2_000),
  authorName: name,
  treatmentId: z.string().optional(),
  doctorId: z.string().optional(),
});

export const chatMessageSchema = z.object({
  message: z.string().trim().min(1, "Type a message.").max(1_200),
  sessionId: z.string().max(64).optional(),
  /** Prior turns, trimmed client-side; the server caps the window again. */
  history: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(2_000) }))
    .max(20)
    .default([]),
});

export const leadSchema = z.object({
  name,
  email: z.union([email, z.literal("")]).optional(),
  phone: optionalPhone,
  interest: z.string().trim().max(120).optional(),
  concerns: z.array(z.string().max(60)).max(10).default([]),
  notes: z.string().trim().max(1_000).optional(),
  source: z.string().max(40).default("ai-assistant"),
});

export const recommendationSchema = z.object({
  concerns: z.array(z.string().min(1).max(40)).min(1, "Choose at least one concern.").max(6),
  skinType: z.enum(["dry", "oily", "combination", "normal", "sensitive"]).optional(),
  ageRange: z.enum(["18-29", "30-39", "40-49", "50-59", "60+"]).optional(),
  downtimeTolerance: z.enum(["none", "minimal", "moderate"]).default("minimal"),
  budget: z.enum(["essential", "considered", "unrestricted"]).default("considered"),
});

// ---------------------------------------------------------------------------
// Profile & settings
// ---------------------------------------------------------------------------

export const profileSchema = z.object({
  name,
  phone: optionalPhone,
  dateOfBirth: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD.")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().max(80).optional(),
  country: z.string().trim().max(80).optional(),
  skinType: z.enum(["dry", "oily", "combination", "normal", "sensitive"]).optional(),
  concerns: z.array(z.string().max(40)).max(10).default([]),
  allergies: z.array(z.string().max(60)).max(20).default([]),
  medicalNotes: z.string().trim().max(4_000).optional(),
});

export const settingsSchema = z.object({
  marketingOptIn: z.boolean().default(false),
  locale: z.enum(["en", "fr", "ar"]).default("en"),
});

// ---------------------------------------------------------------------------
// Admin — content & operations
// ---------------------------------------------------------------------------

export const treatmentCategoryEnum = z.enum([
  "INJECTABLES",
  "FACIALS",
  "SKIN",
  "LASER",
  "BODY",
  "WELLNESS",
]);

export const treatmentSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and hyphens only.")
    .max(80),
  category: treatmentCategoryEnum,
  priceCents: z.coerce.number().int().min(0).max(10_000_000),
  priceMaxCents: z.coerce.number().int().min(0).max(10_000_000).optional().nullable(),
  durationMinutes: z.coerce.number().int().min(15).max(480),
  shortDescription: z.string().trim().min(20).max(280),
  description: z.string().trim().min(80).max(20_000),
  benefits: z.array(z.string().max(160)).max(12).default([]),
  aftercare: z.array(z.string().max(200)).max(12).default([]),
  contraindications: z.array(z.string().max(200)).max(12).default([]),
  concerns: z.array(z.string().max(40)).max(12).default([]),
  downtime: z.string().trim().max(80).optional(),
  sessionsAdvised: z.string().trim().max(80).optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const doctorSchema = z.object({
  name,
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and hyphens only.")
    .max(80),
  title: z.string().trim().min(2).max(80),
  specialty: z.string().trim().min(2).max(120),
  specialties: z.array(z.string().max(60)).max(10).default([]),
  experienceYears: z.coerce.number().int().min(0).max(70),
  biography: z.string().trim().min(80).max(8_000),
  shortBio: z.string().trim().max(280).optional(),
  photoUrl: z.string().url().optional().or(z.literal("")),
  languages: z.array(z.string().max(40)).max(10).default([]),
  consultationFeeCents: z.coerce.number().int().min(0).max(1_000_000).default(0),
  isActive: z.boolean().default(true),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
  /**
   * Optional, not defaulted: the profile form omits these, and replacing them
   * with an empty array would silently wipe a practitioner's clinic hours.
   */
  certifications: z
    .array(
      z.object({
        name: z.string().trim().min(2).max(160),
        issuer: z.string().trim().max(160).optional(),
        year: z.coerce.number().int().min(1950).max(2100).optional(),
      }),
    )
    .max(20)
    .optional(),
  availability: z
    .array(
      z.object({
        dayOfWeek: z.coerce.number().int().min(0).max(6),
        startTime: z.string().regex(/^\d{2}:\d{2}$/),
        endTime: z.string().regex(/^\d{2}:\d{2}$/),
        isActive: z.boolean().default(true),
      }),
    )
    .max(28)
    .optional(),
});

/** Weekly hours and qualifications, edited separately from the profile copy. */
export const doctorScheduleSchema = z.object({
  certifications: z
    .array(
      z.object({
        name: z.string().trim().min(2).max(160),
        issuer: z.string().trim().max(160).optional(),
        year: z.coerce.number().int().min(1950).max(2100).optional(),
      }),
    )
    .max(20)
    .default([]),
  availability: z
    .array(
      z.object({
        dayOfWeek: z.coerce.number().int().min(0).max(6),
        startTime: z.string().regex(/^\d{2}:\d{2}$/, "Use HH:mm."),
        endTime: z.string().regex(/^\d{2}:\d{2}$/, "Use HH:mm."),
      }),
    )
    .max(28)
    .default([])
    .refine((windows) => windows.every((window) => window.endTime > window.startTime), {
      message: "Each window must end after it starts.",
    }),
  treatmentIds: z.array(z.string().min(1)).max(40).default([]),
});

export const blogPostSchema = z.object({
  title: z.string().trim().min(6).max(160),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and hyphens only.")
    .max(90),
  excerpt: z.string().trim().min(40).max(320),
  content: z.string().trim().min(200).max(120_000),
  coverImage: z.string().url().optional().or(z.literal("")),
  category: z.string().trim().min(2).max(60),
  tags: z.array(z.string().max(40)).max(12).default([]),
  status: z.enum(["DRAFT", "SCHEDULED", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  publishedAt: z.string().datetime().optional().or(z.literal("")),
  seoTitle: z.string().trim().max(70).optional(),
  seoDescription: z.string().trim().max(170).optional(),
});

export const faqSchema = z.object({
  question: z.string().trim().min(8).max(240),
  answer: z.string().trim().min(20).max(4_000),
  category: z.string().trim().min(2).max(60).default("General"),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
  isPublished: z.boolean().default(true),
});

export const galleryItemSchema = z.object({
  title: z.string().trim().min(3).max(140),
  description: z.string().trim().max(400).optional(),
  treatmentId: z.string().optional(),
  category: treatmentCategoryEnum,
  beforeUrl: z.string().min(1, "Add an image URL."),
  afterUrl: z.string().min(1, "Add an image URL."),
  width: z.coerce.number().int().min(200).max(6_000).default(1200),
  height: z.coerce.number().int().min(200).max(6_000).default(1500),
  sessions: z.string().trim().max(80).optional(),
  isPublished: z.boolean().default(true),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const appointmentUpdateSchema = z.object({
  status: z
    .enum(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW", "RESCHEDULED"])
    .optional(),
  internalNotes: z.string().trim().max(4_000).optional(),
  startsAt: z.string().datetime().optional(),
  doctorId: z.string().optional(),
  cancellationReason: z.string().trim().max(300).optional(),
});

export const patientUpdateSchema = z.object({
  firstName: name.optional(),
  lastName: name.optional(),
  email: email.optional(),
  phone: optionalPhone,
  medicalNotes: z.string().trim().max(8_000).optional(),
  allergies: z.array(z.string().max(60)).max(30).optional(),
  skinType: z.string().max(40).optional(),
});

export const userUpdateSchema = z.object({
  role: z.enum(["PATIENT", "DOCTOR", "EDITOR", "ADMIN", "SUPER_ADMIN"]).optional(),
  status: z.enum(["PENDING", "ACTIVE", "SUSPENDED", "DEACTIVATED"]).optional(),
});

export const reviewModerationSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]),
  isFeatured: z.boolean().optional(),
  reply: z.string().trim().max(1_500).optional(),
});

export const campaignSchema = z.object({
  subject: z.string().trim().min(6).max(140),
  heading: z.string().trim().min(4).max(140),
  body: z.string().trim().min(40).max(8_000),
  ctaLabel: z.string().trim().max(40).optional(),
  ctaUrl: z.string().url().optional().or(z.literal("")),
  audience: z.enum(["newsletter", "patients", "all"]).default("newsletter"),
  testOnly: z.boolean().default(true),
});

export const pageContentSchema = z.object({
  key: z
    .string()
    .trim()
    .regex(/^[a-z0-9.-]+$/)
    .max(60),
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().max(400).optional(),
  data: z.record(z.string(), z.unknown()),
  status: z.enum(["DRAFT", "SCHEDULED", "PUBLISHED", "ARCHIVED"]).default("PUBLISHED"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type BookingInput = z.infer<typeof bookingSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type RecommendationInput = z.infer<typeof recommendationSchema>;

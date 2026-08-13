/**
 * Seeds a complete, demo-ready clinic.
 *
 * Idempotent by design: every write is an upsert keyed on a natural unique field,
 * so `npm run db:seed` can be re-run against an existing database without
 * duplicating content or clobbering bookings made through the UI.
 */

import bcrypt from "bcryptjs";
import { PrismaClient, type Prisma } from "../src/generated/prisma/index.js";
import { treatments } from "../src/content/treatments";
import { doctors } from "../src/content/doctors";
import { faqs } from "../src/content/faq";
import { posts } from "../src/content/blog";
import { gallery } from "../src/content/gallery";
import { testimonials } from "../src/content/testimonials";

const prisma = new PrismaClient();

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL ?? "admin@maison-esthetique.com";
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD ?? "Maison!Admin2024";
const DEMO_PASSWORD = "Maison!Demo2024";

const daysAgo = (days: number) => new Date(Date.now() - days * 86_400_000);
const daysAhead = (days: number, hour = 10, minute = 0) => {
  const date = new Date(Date.now() + days * 86_400_000);
  date.setUTCHours(hour, minute, 0, 0);
  return date;
};

async function main() {
  console.log("Seeding Maison Esthétique…\n");

  const [adminHash, demoHash] = await Promise.all([
    bcrypt.hash(ADMIN_PASSWORD, 12),
    bcrypt.hash(DEMO_PASSWORD, 12),
  ]);

  // -------------------------------------------------------------------------
  // Staff accounts
  // -------------------------------------------------------------------------

  const admin = await prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: { role: "SUPER_ADMIN", status: "ACTIVE" },
    create: {
      email: ADMIN_EMAIL,
      name: "Maison Administrator",
      passwordHash: adminHash,
      role: "SUPER_ADMIN",
      status: "ACTIVE",
      emailVerified: new Date(),
    },
  });

  const editor = await prisma.user.upsert({
    where: { email: "editor@maison-esthetique.com" },
    update: { role: "EDITOR", status: "ACTIVE" },
    create: {
      email: "editor@maison-esthetique.com",
      name: "Journal Editor",
      passwordHash: demoHash,
      role: "EDITOR",
      status: "ACTIVE",
      emailVerified: new Date(),
    },
  });

  console.log(`  ✓ staff accounts (${admin.email}, ${editor.email})`);

  // -------------------------------------------------------------------------
  // Treatments
  // -------------------------------------------------------------------------

  const treatmentBySlug = new Map<string, string>();

  for (const treatment of treatments) {
    const fields = {
      name: treatment.name,
      category: treatment.category,
      priceCents: treatment.priceCents,
      priceMaxCents: treatment.priceMaxCents ?? null,
      durationMinutes: treatment.durationMinutes,
      shortDescription: treatment.shortDescription,
      description: treatment.description,
      benefits: treatment.benefits,
      aftercare: treatment.aftercare,
      contraindications: treatment.contraindications,
      concerns: treatment.concerns,
      downtime: treatment.downtime,
      sessionsAdvised: treatment.sessionsAdvised,
      imageUrl: treatment.imageUrl,
      isFeatured: treatment.isFeatured,
      displayOrder: treatment.displayOrder,
      isActive: true,
    };

    const record = await prisma.treatment.upsert({
      where: { slug: treatment.slug },
      update: fields,
      create: { slug: treatment.slug, ...fields },
    });

    treatmentBySlug.set(treatment.slug, record.id);
  }

  console.log(`  ✓ ${treatments.length} treatments`);

  // -------------------------------------------------------------------------
  // Practitioners, with linked staff logins, availability and certifications
  // -------------------------------------------------------------------------

  const doctorBySlug = new Map<string, string>();

  for (const doctor of doctors) {
    const email = `${doctor.slug}@maison-esthetique.com`;

    const doctorUser = await prisma.user.upsert({
      where: { email },
      update: { role: "DOCTOR", status: "ACTIVE" },
      create: {
        email,
        name: doctor.name,
        passwordHash: demoHash,
        role: "DOCTOR",
        status: "ACTIVE",
        emailVerified: new Date(),
        image: doctor.photoUrl,
      },
    });

    const fields = {
      userId: doctorUser.id,
      name: doctor.name,
      title: doctor.title,
      specialty: doctor.specialty,
      specialties: doctor.specialties,
      experienceYears: doctor.experienceYears,
      biography: doctor.biography,
      shortBio: doctor.shortBio,
      photoUrl: doctor.photoUrl,
      languages: doctor.languages,
      consultationFeeCents: doctor.consultationFeeCents,
      displayOrder: doctor.displayOrder,
      isActive: true,
    };

    const record = await prisma.doctor.upsert({
      where: { slug: doctor.slug },
      update: fields,
      create: { slug: doctor.slug, ...fields },
    });

    doctorBySlug.set(doctor.slug, record.id);

    // Certifications, availability and treatment links are fully owned by the
    // content module, so replacing them wholesale keeps the database in step.
    await prisma.doctorCertification.deleteMany({ where: { doctorId: record.id } });
    await prisma.doctorCertification.createMany({
      data: doctor.certifications.map((certification) => ({
        doctorId: record.id,
        name: certification.name,
        issuer: certification.issuer ?? null,
        year: certification.year ?? null,
      })),
    });

    await prisma.doctorAvailability.deleteMany({ where: { doctorId: record.id } });
    await prisma.doctorAvailability.createMany({
      data: doctor.availability.map((window) => ({
        doctorId: record.id,
        dayOfWeek: window.dayOfWeek,
        startTime: window.startTime,
        endTime: window.endTime,
      })),
    });

    await prisma.doctorTreatment.deleteMany({ where: { doctorId: record.id } });
    await prisma.doctorTreatment.createMany({
      data: doctor.treatments
        .map((slug) => treatmentBySlug.get(slug))
        .filter((id): id is string => Boolean(id))
        .map((treatmentId) => ({ doctorId: record.id, treatmentId })),
    });
  }

  console.log(`  ✓ ${doctors.length} practitioners with availability and certifications`);

  // -------------------------------------------------------------------------
  // Demo patients
  // -------------------------------------------------------------------------

  const demoPatients = [
    {
      email: "patient@maison-esthetique.com",
      firstName: "Amelie",
      lastName: "Rousseau",
      phone: "+1 555 0134 8890",
      skinType: "combination",
      concerns: ["Fine lines", "Dullness"],
      allergies: ["Penicillin"],
    },
    {
      email: "olivia.chen@example.com",
      firstName: "Olivia",
      lastName: "Chen",
      phone: "+1 555 0134 2201",
      skinType: "sensitive",
      concerns: ["Redness", "Pigmentation"],
      allergies: [],
    },
    {
      email: "marcus.hale@example.com",
      firstName: "Marcus",
      lastName: "Hale",
      phone: "+1 555 0134 7745",
      skinType: "oily",
      concerns: ["Acne", "Enlarged pores"],
      allergies: ["Latex"],
    },
  ];

  const patientIds: string[] = [];
  let portalUserId = "";

  for (const [index, patient] of demoPatients.entries()) {
    const user = await prisma.user.upsert({
      where: { email: patient.email },
      update: { status: "ACTIVE" },
      create: {
        email: patient.email,
        name: `${patient.firstName} ${patient.lastName}`,
        passwordHash: demoHash,
        role: "PATIENT",
        status: "ACTIVE",
        emailVerified: new Date(),
        phone: patient.phone,
        marketingOptIn: index === 0,
      },
    });

    if (index === 0) portalUserId = user.id;

    const fields = {
      firstName: patient.firstName,
      lastName: patient.lastName,
      email: patient.email,
      phone: patient.phone,
      skinType: patient.skinType,
      concerns: patient.concerns,
      allergies: patient.allergies,
    };

    const record = await prisma.patient.upsert({
      where: { userId: user.id },
      update: fields,
      create: { ...fields, userId: user.id, consentAt: daysAgo(120) },
    });

    patientIds.push(record.id);
  }

  console.log(`  ✓ ${demoPatients.length} demo patients`);

  // -------------------------------------------------------------------------
  // Appointments — a believable mix of history and upcoming bookings
  // -------------------------------------------------------------------------

  const appointmentPlan: {
    reference: string;
    patientIndex: number;
    doctorSlug: string;
    treatmentSlug: string;
    scheduledFor: Date;
    status: Prisma.AppointmentCreateInput["status"];
  }[] = [
    { reference: "ME-SEED0001", patientIndex: 0, doctorSlug: "elena-marchetti", treatmentSlug: "botox", scheduledFor: daysAhead(6, 14), status: "CONFIRMED" },
    { reference: "ME-SEED0002", patientIndex: 0, doctorSlug: "yuki-tanaka", treatmentSlug: "skin-rejuvenation", scheduledFor: daysAhead(21, 11), status: "PENDING" },
    { reference: "ME-SEED0003", patientIndex: 0, doctorSlug: "sofia-almeida", treatmentSlug: "hydrafacial", scheduledFor: daysAgo(34), status: "COMPLETED" },
    { reference: "ME-SEED0004", patientIndex: 1, doctorSlug: "adam-osei", treatmentSlug: "laser-therapy", scheduledFor: daysAhead(3, 16), status: "CONFIRMED" },
    { reference: "ME-SEED0005", patientIndex: 1, doctorSlug: "adam-osei", treatmentSlug: "chemical-peels", scheduledFor: daysAgo(20), status: "COMPLETED" },
    { reference: "ME-SEED0006", patientIndex: 2, doctorSlug: "adam-osei", treatmentSlug: "acne-treatment", scheduledFor: daysAhead(9, 9), status: "CONFIRMED" },
    { reference: "ME-SEED0007", patientIndex: 2, doctorSlug: "sofia-almeida", treatmentSlug: "body-contouring", scheduledFor: daysAgo(65), status: "CANCELLED" },
    { reference: "ME-SEED0008", patientIndex: 1, doctorSlug: "yuki-tanaka", treatmentSlug: "polynucleotide-therapy", scheduledFor: daysAgo(8), status: "COMPLETED" },
  ];

  const appointmentIds: string[] = [];

  for (const plan of appointmentPlan) {
    const treatmentId = treatmentBySlug.get(plan.treatmentSlug);
    const doctorId = doctorBySlug.get(plan.doctorSlug);
    const patientId = patientIds[plan.patientIndex];
    const treatment = treatments.find((entry) => entry.slug === plan.treatmentSlug);
    if (!treatmentId || !doctorId || !patientId || !treatment) continue;

    const record = await prisma.appointment.upsert({
      where: { reference: plan.reference },
      update: { status: plan.status },
      create: {
        reference: plan.reference,
        patientId,
        doctorId,
        treatmentId,
        scheduledFor: plan.scheduledFor,
        endsAt: new Date(plan.scheduledFor.getTime() + treatment.durationMinutes * 60_000),
        durationMinutes: treatment.durationMinutes,
        status: plan.status,
        priceCents: treatment.priceCents,
        source: "website",
        ...(plan.status === "CONFIRMED" || plan.status === "COMPLETED"
          ? { confirmedAt: daysAgo(2) }
          : {}),
        ...(plan.status === "COMPLETED" ? { completedAt: plan.scheduledFor } : {}),
        ...(plan.status === "CANCELLED"
          ? { cancelledAt: daysAgo(66), cancellationReason: "Patient travelling" }
          : {}),
      },
    });

    appointmentIds.push(record.id);
  }

  console.log(`  ✓ ${appointmentPlan.length} appointments`);

  // -------------------------------------------------------------------------
  // Payments
  // -------------------------------------------------------------------------

  const paymentPlan = [
    { invoice: "INV-2024-0148", amountCents: 32_000, description: "Hydrafacial", age: 34, status: "SUCCEEDED" as const },
    { invoice: "INV-2024-0157", amountCents: 42_000, description: "Chemical peel course (1 of 4)", age: 20, status: "SUCCEEDED" as const },
    { invoice: "INV-2024-0169", amountCents: 48_000, description: "Polynucleotide therapy", age: 8, status: "SUCCEEDED" as const },
    { invoice: "INV-2024-0172", amountCents: 42_000, description: "Botox — deposit", age: 1, status: "REQUIRES_PAYMENT" as const },
  ];

  for (const [index, payment] of paymentPlan.entries()) {
    await prisma.payment.upsert({
      where: { invoiceNumber: payment.invoice },
      update: { status: payment.status },
      create: {
        userId: portalUserId,
        appointmentId: appointmentIds[index] ?? null,
        invoiceNumber: payment.invoice,
        amountCents: payment.amountCents,
        currency: "usd",
        status: payment.status,
        description: payment.description,
        createdAt: daysAgo(payment.age),
      },
    });
  }

  console.log(`  ✓ ${paymentPlan.length} payments`);

  // -------------------------------------------------------------------------
  // Reviews
  // -------------------------------------------------------------------------

  for (const [index, testimonial] of testimonials.entries()) {
    const data = {
      authorName: testimonial.authorName,
      rating: testimonial.rating,
      title: testimonial.title,
      body: testimonial.body,
      status: "APPROVED" as const,
      isFeatured: testimonial.isFeatured,
      isVerified: true,
      treatmentId: testimonial.treatmentSlug
        ? (treatmentBySlug.get(testimonial.treatmentSlug) ?? null)
        : null,
      doctorId: testimonial.doctorSlug ? (doctorBySlug.get(testimonial.doctorSlug) ?? null) : null,
      patientId: patientIds[index % patientIds.length] ?? null,
      createdAt: daysAgo(testimonial.daysAgo),
    };

    const existing = await prisma.review.findFirst({
      where: { authorName: testimonial.authorName, title: testimonial.title },
      select: { id: true },
    });

    if (existing) await prisma.review.update({ where: { id: existing.id }, data });
    else await prisma.review.create({ data });
  }

  // One pending review, so the moderation queue in the admin panel is not empty.
  const pendingExists = await prisma.review.findFirst({
    where: { authorName: "Nadia F.", status: "PENDING" },
    select: { id: true },
  });

  if (!pendingExists) {
    await prisma.review.create({
      data: {
        authorName: "Nadia F.",
        rating: 4,
        title: "Excellent treatment, difficult parking",
        body: "The treatment itself was faultless and Dr Tanaka was extremely thorough. My only complaint is that parking nearby is genuinely difficult and I would suggest the clinic mention it when confirming appointments.",
        status: "PENDING",
        doctorId: doctorBySlug.get("yuki-tanaka") ?? null,
        createdAt: daysAgo(2),
      },
    });
  }

  console.log(`  ✓ ${testimonials.length + 1} reviews (1 pending moderation)`);

  // -------------------------------------------------------------------------
  // Journal
  // -------------------------------------------------------------------------

  for (const post of posts) {
    const fields = {
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      coverImage: post.coverImage,
      category: post.category,
      tags: post.tags,
      status: "PUBLISHED" as const,
      publishedAt: daysAgo(post.publishedDaysAgo),
      readingMinutes: post.readingMinutes,
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
      authorName: post.authorName,
    };

    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: fields,
      create: {
        ...fields,
        slug: post.slug,
        viewCount: 120 + post.publishedDaysAgo * 7,
        authorId: editor.id,
      },
    });
  }

  // A draft, so the admin content list shows both states.
  await prisma.blogPost.upsert({
    where: { slug: "notes-on-sunscreen-reapplication" },
    update: {},
    create: {
      title: "Notes on sunscreen reapplication",
      slug: "notes-on-sunscreen-reapplication",
      excerpt:
        "Everyone knows to reapply. Almost nobody does it correctly. A short, unglamorous piece on the mechanics.",
      content:
        "<p>Draft in progress — pending clinical review before publication.</p><p>The core argument: reapplication over make-up is a genuine practical problem, and the powder and mist formats that claim to solve it deliver a fraction of the labelled protection under real-world application. We will publish measured figures rather than repeat manufacturer claims.</p>",
      coverImage: "/media/journal-05.svg",
      category: "Skin science",
      tags: ["sunscreen", "photoprotection"],
      status: "DRAFT",
      readingMinutes: 3,
      authorId: editor.id,
      authorName: "Dr Adam Osei",
    },
  });

  console.log(`  ✓ ${posts.length + 1} journal entries (1 draft)`);

  // -------------------------------------------------------------------------
  // FAQ, gallery, CMS blocks
  // -------------------------------------------------------------------------

  for (const faq of faqs) {
    const existing = await prisma.faq.findFirst({ where: { question: faq.question } });
    if (existing) await prisma.faq.update({ where: { id: existing.id }, data: faq });
    else await prisma.faq.create({ data: faq });
  }

  console.log(`  ✓ ${faqs.length} FAQ entries`);

  for (const item of gallery) {
    const data = {
      title: item.title,
      description: item.description,
      category: item.category,
      beforeUrl: item.beforeUrl,
      afterUrl: item.afterUrl,
      width: item.width,
      height: item.height,
      sessions: item.sessions,
      displayOrder: item.displayOrder,
      isPublished: true,
      treatmentId: item.treatmentSlug ? (treatmentBySlug.get(item.treatmentSlug) ?? null) : null,
    };

    const existing = await prisma.galleryItem.findFirst({ where: { title: item.title } });
    if (existing) await prisma.galleryItem.update({ where: { id: existing.id }, data });
    else await prisma.galleryItem.create({ data });
  }

  console.log(`  ✓ ${gallery.length} gallery cases`);

  const cmsBlocks: {
    key: string;
    title: string;
    description: string;
    data: Prisma.InputJsonValue;
  }[] = [
    {
      key: "home.hero",
      title: "Home — hero",
      description: "Headline, supporting line and call to action on the home page.",
      data: {
        eyebrow: "Physician-led aesthetic medicine",
        headline: "The art of considered beauty",
        subline:
          "A clinic built on restraint: the smallest effective dose, treatment of structure rather than surface, and the honesty to say no.",
        primaryCta: { label: "Book a consultation", href: "/book" },
        secondaryCta: { label: "Explore treatments", href: "/treatments" },
      },
    },
    {
      key: "home.statement",
      title: "Home — statement",
      description: "Editorial statement block beneath the hero.",
      data: {
        heading: "We would rather decline than disappoint",
        body: "Roughly one in nine consultations here ends without a booking. That is not a failure of salesmanship — it is the point. Aesthetic medicine works when the plan fits the face in front of you, and when someone is willing to say so plainly.",
        signature: "Dr Elena Marchetti, Medical Director",
      },
    },
    {
      key: "about.intro",
      title: "About — introduction",
      description: "Opening copy on the About page.",
      data: {
        heading: "A clinic, not a salon",
        body: "Maison Esthétique opened in 2014 with four treatment rooms, one laser and a rule that has not changed since: every patient is assessed by a physician before anything is offered to them.",
      },
    },
    {
      key: "site.announcement",
      title: "Site — announcement bar",
      description: "Optional banner shown above the header. Set enabled to false to hide.",
      data: {
        enabled: true,
        message: "Now welcoming new patients — consultations available within two weeks.",
        href: "/book",
        linkLabel: "Reserve",
      },
    },
  ];

  for (const block of cmsBlocks) {
    await prisma.pageContent.upsert({
      where: { key: block.key },
      update: { title: block.title, description: block.description, data: block.data },
      create: { ...block, status: "PUBLISHED" },
    });
  }

  await prisma.siteSetting.upsert({
    where: { key: "clinic" },
    update: {},
    create: {
      key: "clinic",
      value: {
        bookingLeadTimeMinutes: 120,
        cancellationWindowHours: 24,
        slotGranularityMinutes: 15,
      },
    },
  });

  console.log(`  ✓ ${cmsBlocks.length} CMS blocks and site settings`);

  // -------------------------------------------------------------------------
  // Engagement records, so the admin dashboard has data on first load
  // -------------------------------------------------------------------------

  const subscribers = [
    "amelie.rousseau@example.com",
    "olivia.chen@example.com",
    "farah.haddad@example.com",
    "grace.adeyemi@example.com",
    "tomas.ribeiro@example.com",
  ];

  for (const email of subscribers) {
    await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: {},
      create: { email, isConfirmed: true, source: "website" },
    });
  }

  const leads = [
    { name: "Isabelle Fournier", email: "isabelle.f@example.com", interest: "Dermal Fillers", concerns: ["Volume loss"], status: "NEW" as const, score: 72 },
    { name: "Jonah Weiss", phone: "+1 555 0177 4412", interest: "Laser Therapy", concerns: ["Pigmentation"], status: "CONTACTED" as const, score: 58 },
    { name: "Rania Khoury", email: "rania.k@example.com", interest: "Skin Rejuvenation", concerns: ["Fine lines", "Laxity"], status: "QUALIFIED" as const, score: 84 },
  ];

  for (const lead of leads) {
    const existing = await prisma.lead.findFirst({ where: { name: lead.name } });
    if (!existing) await prisma.lead.create({ data: lead });
  }

  const messages = [
    {
      name: "Helena Vogt",
      email: "helena.vogt@example.com",
      subject: "Consultation availability in March",
      message:
        "I am visiting the city for two weeks in March and would like to arrange a consultation with Dr Marchetti. Is there any availability in the mornings? I would also like to understand whether a treatment plan could realistically be completed within that window.",
    },
    {
      name: "Peter Nowak",
      email: "peter.nowak@example.com",
      phone: "+1 555 0188 2210",
      subject: "Laser for rosacea",
      message:
        "I have had rosacea for around fifteen years and have tried topical treatments without much success. I read your article on vascular lasers and would like to know whether I would be a candidate, and roughly what a course would cost.",
    },
  ];

  for (const message of messages) {
    const existing = await prisma.contactMessage.findFirst({
      where: { email: message.email, subject: message.subject },
    });
    if (!existing) await prisma.contactMessage.create({ data: message });
  }

  if (portalUserId) {
    const existingNotifications = await prisma.notification.count({
      where: { userId: portalUserId },
    });

    if (existingNotifications === 0) {
      await prisma.notification.createMany({
        data: [
          {
            userId: portalUserId,
            type: "APPOINTMENT",
            title: "Appointment confirmed",
            message: "Botox with Dr Elena Marchetti is confirmed for next week.",
            link: "/dashboard/appointments",
          },
          {
            userId: portalUserId,
            type: "PAYMENT",
            title: "Deposit outstanding",
            message: "A deposit of $420 is outstanding for your upcoming appointment.",
            link: "/dashboard/payments",
          },
          {
            userId: portalUserId,
            type: "SYSTEM",
            title: "Aftercare notes available",
            message: "Your Hydrafacial aftercare notes are ready to read.",
            link: "/dashboard",
            isRead: true,
            readAt: daysAgo(30),
          },
        ],
      });
    }

    const savedCount = await prisma.savedTreatment.count({ where: { userId: portalUserId } });
    if (savedCount === 0) {
      const saved = ["profhilo-bio-remodelling", "polynucleotide-therapy", "laser-therapy"]
        .map((slug) => treatmentBySlug.get(slug))
        .filter((id): id is string => Boolean(id));

      await prisma.savedTreatment.createMany({
        data: saved.map((treatmentId) => ({ userId: portalUserId, treatmentId })),
      });
    }
  }

  console.log("  ✓ subscribers, leads, messages, notifications, saved treatments");

  // -------------------------------------------------------------------------
  // Analytics sample, so the admin charts render meaningfully
  // -------------------------------------------------------------------------

  if ((await prisma.analyticsEvent.count()) === 0) {
    const paths = ["/", "/treatments", "/treatments/botox", "/doctors", "/gallery", "/blog", "/book"];
    const events: Prisma.AnalyticsEventCreateManyInput[] = [];

    for (let day = 29; day >= 0; day--) {
      // A gentle weekday/weekend rhythm rather than uniform noise.
      const weekday = new Date(Date.now() - day * 86_400_000).getUTCDay();
      const weight = weekday === 0 || weekday === 6 ? 0.6 : 1;
      const views = Math.round((40 + Math.round(Math.sin(day / 4) * 12) + day / 3) * weight);

      for (let i = 0; i < views; i++) {
        events.push({
          name: "page_view",
          path: paths[i % paths.length]!,
          createdAt: new Date(Date.now() - day * 86_400_000 - i * 60_000),
        });
      }

      for (let i = 0; i < Math.max(1, Math.round(views / 12)); i++) {
        events.push({
          name: "booking_started",
          path: "/book",
          createdAt: new Date(Date.now() - day * 86_400_000 - i * 300_000),
        });
      }
    }

    await prisma.analyticsEvent.createMany({ data: events });
    console.log(`  ✓ ${events.length} analytics events (30 days)`);
  }

  // Keep each practitioner's aggregate rating consistent with their reviews.
  for (const doctorId of doctorBySlug.values()) {
    const aggregate = await prisma.review.aggregate({
      where: { doctorId, status: "APPROVED" },
      _avg: { rating: true },
      _count: true,
    });

    await prisma.doctor.update({
      where: { id: doctorId },
      data: {
        rating: Number((aggregate._avg.rating ?? 0).toFixed(2)),
        reviewCount: aggregate._count,
      },
    });
  }

  console.log("\nSeed complete. Sign in with:\n");
  console.log(`  Admin      ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
  console.log(`  Editor     editor@maison-esthetique.com / ${DEMO_PASSWORD}`);
  console.log(`  Patient    patient@maison-esthetique.com / ${DEMO_PASSWORD}`);
  console.log(`  Doctor     elena-marchetti@maison-esthetique.com / ${DEMO_PASSWORD}\n`);
}

main()
  .catch((error) => {
    console.error("\nSeed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

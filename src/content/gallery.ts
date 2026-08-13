import type { TreatmentCategory } from "@/lib/db";

/**
 * Before/after archive.
 *
 * Placeholder artwork ships with the repository so the gallery is never empty;
 * production imagery is uploaded through the admin panel and served by
 * Cloudinary. Dimensions are intentionally varied to exercise the masonry layout
 * at every breakpoint.
 */

export type GallerySeed = {
  title: string;
  description: string;
  treatmentSlug?: string;
  category: TreatmentCategory;
  beforeUrl: string;
  afterUrl: string;
  width: number;
  height: number;
  sessions: string;
  displayOrder: number;
};

export const gallery: GallerySeed[] = [
  {
    title: "Glabellar softening",
    description: "Conservative dosing across the glabellar complex, reviewed at fourteen days.",
    treatmentSlug: "botox",
    category: "INJECTABLES",
    beforeUrl: "/media/gallery-01-before.svg",
    afterUrl: "/media/gallery-01-after.svg",
    width: 1000,
    height: 1250,
    sessions: "1 session · 14 days",
    displayOrder: 1,
  },
  {
    title: "Mid-face restoration",
    description: "Structural placement on the maxilla; no product in the nasolabial fold itself.",
    treatmentSlug: "dermal-fillers",
    category: "INJECTABLES",
    beforeUrl: "/media/gallery-02-before.svg",
    afterUrl: "/media/gallery-02-after.svg",
    width: 1000,
    height: 1400,
    sessions: "1 session · 4 weeks",
    displayOrder: 2,
  },
  {
    title: "Melasma clearance",
    description: "Fitzpatrick V skin, four weeks of priming then five conservative laser passes.",
    treatmentSlug: "laser-therapy",
    category: "LASER",
    beforeUrl: "/media/gallery-03-before.svg",
    afterUrl: "/media/gallery-03-after.svg",
    width: 1000,
    height: 1100,
    sessions: "5 sessions · 6 months",
    displayOrder: 3,
  },
  {
    title: "Inflammatory acne",
    description: "Prescription therapy with in-clinic salicylic protocol and monthly review.",
    treatmentSlug: "acne-treatment",
    category: "SKIN",
    beforeUrl: "/media/gallery-04-before.svg",
    afterUrl: "/media/gallery-04-after.svg",
    width: 1000,
    height: 1300,
    sessions: "12 weeks",
    displayOrder: 4,
  },
  {
    title: "Texture and pore refinement",
    description: "Three radiofrequency microneedling sessions with polynucleotide infusion.",
    treatmentSlug: "skin-rejuvenation",
    category: "SKIN",
    beforeUrl: "/media/gallery-05-before.svg",
    afterUrl: "/media/gallery-05-after.svg",
    width: 1000,
    height: 1000,
    sessions: "3 sessions · 12 weeks",
    displayOrder: 5,
  },
  {
    title: "Submental contour",
    description: "Two cryolipolysis cycles with radiofrequency tightening, measured at twelve weeks.",
    treatmentSlug: "body-contouring",
    category: "BODY",
    beforeUrl: "/media/gallery-06-before.svg",
    afterUrl: "/media/gallery-06-after.svg",
    width: 1000,
    height: 1350,
    sessions: "2 cycles · 12 weeks",
    displayOrder: 6,
  },
  {
    title: "Periorbital crepiness",
    description: "Polynucleotide course; no filler placed in the tear trough.",
    treatmentSlug: "polynucleotide-therapy",
    category: "SKIN",
    beforeUrl: "/media/gallery-07-before.svg",
    afterUrl: "/media/gallery-07-after.svg",
    width: 1000,
    height: 1150,
    sessions: "3 sessions · 8 weeks",
    displayOrder: 7,
  },
  {
    title: "Immediate clarity",
    description: "Single Hydrafacial with a brightening booster, photographed the same afternoon.",
    treatmentSlug: "hydrafacial",
    category: "FACIALS",
    beforeUrl: "/media/gallery-08-before.svg",
    afterUrl: "/media/gallery-08-after.svg",
    width: 1000,
    height: 1250,
    sessions: "1 session · same day",
    displayOrder: 8,
  },
  {
    title: "Post-acne pigmentation",
    description: "Graduated mandelic peel course with strict photoprotection between sessions.",
    treatmentSlug: "chemical-peels",
    category: "SKIN",
    beforeUrl: "/media/gallery-09-before.svg",
    afterUrl: "/media/gallery-09-after.svg",
    width: 1000,
    height: 1400,
    sessions: "4 sessions · 12 weeks",
    displayOrder: 9,
  },
  {
    title: "Full-face bio-remodelling",
    description: "Two Profhilo sessions four weeks apart; hydration and bounce, no change in shape.",
    treatmentSlug: "profhilo-bio-remodelling",
    category: "INJECTABLES",
    beforeUrl: "/media/gallery-10-before.svg",
    afterUrl: "/media/gallery-10-after.svg",
    width: 1000,
    height: 1050,
    sessions: "2 sessions · 8 weeks",
    displayOrder: 10,
  },
  {
    title: "Jawline definition",
    description: "Firm gel on the mandibular border, placed to restore an existing outline.",
    treatmentSlug: "dermal-fillers",
    category: "INJECTABLES",
    beforeUrl: "/media/gallery-11-before.svg",
    afterUrl: "/media/gallery-11-after.svg",
    width: 1000,
    height: 1300,
    sessions: "1 session · 4 weeks",
    displayOrder: 11,
  },
  {
    title: "Background redness",
    description: "Long-pulsed Nd:YAG for rosacea-associated erythema and visible vessels.",
    treatmentSlug: "laser-therapy",
    category: "LASER",
    beforeUrl: "/media/gallery-12-before.svg",
    afterUrl: "/media/gallery-12-after.svg",
    width: 1000,
    height: 1200,
    sessions: "3 sessions · 10 weeks",
    displayOrder: 12,
  },
];

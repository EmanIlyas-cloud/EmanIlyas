import type { TreatmentCategory } from "@/lib/db";

/**
 * Canonical treatment menu.
 *
 * This is the source the seed script writes into the database, and the fallback
 * the marketing pages render when the database is empty or unreachable — so the
 * public site is never blank.
 */

export type TreatmentSeed = {
  slug: string;
  name: string;
  category: TreatmentCategory;
  priceCents: number;
  priceMaxCents?: number;
  durationMinutes: number;
  shortDescription: string;
  description: string;
  benefits: string[];
  aftercare: string[];
  contraindications: string[];
  concerns: string[];
  downtime: string;
  sessionsAdvised: string;
  imageUrl: string;
  isFeatured: boolean;
  displayOrder: number;
};

export const CATEGORY_LABELS: Record<TreatmentCategory, string> = {
  INJECTABLES: "Injectables",
  FACIALS: "Facials",
  SKIN: "Skin health",
  LASER: "Laser",
  BODY: "Body",
  WELLNESS: "Wellness",
};

export const CATEGORY_DESCRIPTIONS: Record<TreatmentCategory, string> = {
  INJECTABLES: "Precision neuromodulators and fillers, dosed conservatively for movement you keep.",
  FACIALS: "Medical-grade facials that respect the barrier while resurfacing and hydrating.",
  SKIN: "Protocols for pigment, texture and acne, built on prescription-strength actives.",
  LASER: "Device-led resurfacing and vascular work, calibrated to your Fitzpatrick type.",
  BODY: "Non-surgical contouring and skin tightening for the body and jawline.",
  WELLNESS: "Intravenous nutrition and longevity therapies to support the work we do on the surface.",
};

export const CONCERNS = [
  "Fine lines",
  "Deep wrinkles",
  "Volume loss",
  "Dullness",
  "Dehydration",
  "Pigmentation",
  "Acne",
  "Acne scarring",
  "Redness",
  "Enlarged pores",
  "Laxity",
  "Double chin",
  "Body contour",
  "Hair loss",
] as const;

export const treatments: TreatmentSeed[] = [
  {
    slug: "botox",
    name: "Botox",
    category: "INJECTABLES",
    priceCents: 42_000,
    priceMaxCents: 78_000,
    durationMinutes: 30,
    shortDescription:
      "Micro-dosed neuromodulator that softens expression lines while leaving your face free to move.",
    description:
      "Our approach to botulinum toxin is deliberately conservative. We map your movement patterns at rest and in animation, then place the smallest effective dose across the frontalis, glabella and orbicularis oculi. The result is a face that reads rested rather than treated — you keep the ability to raise a brow, and the lines that soften are the ones you asked about.\n\nTreatment takes under thirty minutes. A topical anaesthetic is available but rarely needed; most patients describe the sensation as a brief pinch. Onset begins at day three, with the final result visible at fourteen days, when we review you at no charge and refine if required.",
    benefits: [
      "Softens forehead, glabellar and periorbital lines",
      "Lifts the lateral brow without a surgical look",
      "Prevents static lines from etching in over time",
      "No downtime — return to your day immediately",
    ],
    aftercare: [
      "Stay upright for four hours and avoid pressure on treated areas",
      "Skip strenuous exercise, saunas and steam for 24 hours",
      "Avoid facials and facial massage for two weeks",
      "Expect onset at day three and full effect at day fourteen",
    ],
    contraindications: [
      "Pregnancy or breastfeeding",
      "Neuromuscular disorders such as myasthenia gravis",
      "Active infection at the injection site",
      "Known hypersensitivity to botulinum toxin",
    ],
    concerns: ["Fine lines", "Deep wrinkles"],
    downtime: "None",
    sessionsAdvised: "Every 3–4 months",
    imageUrl: "/media/treatment-injectables-01.svg",
    isFeatured: true,
    displayOrder: 1,
  },
  {
    slug: "dermal-fillers",
    name: "Dermal Fillers",
    category: "INJECTABLES",
    priceCents: 68_000,
    priceMaxCents: 145_000,
    durationMinutes: 60,
    shortDescription:
      "Hyaluronic acid placed on structure — cheek, jaw, chin and temple — to restore proportion, not volume for its own sake.",
    description:
      "Filler is an architectural tool. We assess the face in thirds, identify where bone and fat have receded, and rebuild support at the periosteum before addressing any surface line. Working structurally means less product, a longer-lasting result, and none of the heaviness associated with over-filling.\n\nEvery treatment uses a cross-linked hyaluronic acid matched to the tissue depth: firmer gels on bone, softer gels in the superficial planes. All injections are performed with cannula where anatomy allows, and we keep hyaluronidase on site as a matter of protocol.",
    benefits: [
      "Restores mid-face and jawline definition",
      "Balances asymmetry and profile proportion",
      "Immediately visible, reversible if ever needed",
      "Results hold for 9–18 months depending on site",
    ],
    aftercare: [
      "Expect mild swelling for 48 hours and possible bruising for a week",
      "Sleep on your back for two nights",
      "Avoid alcohol for 24 hours and exercise for 48 hours",
      "Do not book within two weeks of a significant event",
    ],
    contraindications: [
      "Pregnancy or breastfeeding",
      "Active autoimmune flare or skin infection",
      "History of anaphylaxis to hyaluronic acid or lidocaine",
      "Anticoagulant therapy without physician clearance",
    ],
    concerns: ["Volume loss", "Deep wrinkles", "Laxity"],
    downtime: "48 hours of mild swelling",
    sessionsAdvised: "Every 9–18 months",
    imageUrl: "/media/treatment-injectables-02.svg",
    isFeatured: true,
    displayOrder: 2,
  },
  {
    slug: "hydrafacial",
    name: "Hydrafacial",
    category: "FACIALS",
    priceCents: 32_000,
    durationMinutes: 60,
    shortDescription:
      "Vortex cleansing, gentle acid resurfacing and antioxidant infusion in a single, calm sixty minutes.",
    description:
      "The Hydrafacial does three things at once: it lifts debris from the follicle with a vortex tip, resurfaces with a mild glycolic and salicylic blend, and then pushes peptides, antioxidants and hyaluronic acid back into the skin. Because extraction is done by suction rather than pressure, there is no trauma and no post-treatment redness worth hiding.\n\nWe finish with LED and a bespoke booster chosen for your primary concern. It is the treatment we recommend before a wedding, a photograph or a flight — visible clarity the same afternoon, and nothing that can go wrong.",
    benefits: [
      "Immediate clarity and light reflection",
      "Painless extraction of congestion",
      "Deeply hydrating without heaviness",
      "Suitable during pregnancy",
    ],
    aftercare: [
      "Avoid retinoids and exfoliating acids for 48 hours",
      "Wear broad-spectrum SPF 50 the following day",
      "Skip swimming pools and saunas for 24 hours",
    ],
    contraindications: [
      "Active cold sore or open lesion",
      "Recent isotretinoin course within six months",
      "Allergy to shellfish or salicylates",
    ],
    concerns: ["Dullness", "Dehydration", "Enlarged pores", "Acne"],
    downtime: "None",
    sessionsAdvised: "Monthly",
    imageUrl: "/media/treatment-facials-01.svg",
    isFeatured: true,
    displayOrder: 3,
  },
  {
    slug: "skin-rejuvenation",
    name: "Skin Rejuvenation",
    category: "SKIN",
    priceCents: 55_000,
    priceMaxCents: 95_000,
    durationMinutes: 75,
    shortDescription:
      "A physician-designed programme of microneedling, polynucleotides and topical actives that rebuilds skin quality over months, not minutes.",
    description:
      "Rejuvenation is a programme rather than a procedure. We begin with imaging to quantify pigment, vascularity and pore structure, then combine radiofrequency microneedling with polynucleotide or growth-factor infusion to stimulate collagen from within. Between visits, a prescription-strength home regimen does the quiet work.\n\nMost patients see refinement at week four and a genuine change in skin quality — thickness, bounce, evenness of tone — by month three. We re-image at each milestone so progress is measured, not remembered.",
    benefits: [
      "Improves texture, firmness and pore appearance",
      "Builds collagen and elastin over 12 weeks",
      "Softens early laxity without surgery",
      "Safe for all Fitzpatrick skin types",
    ],
    aftercare: [
      "Expect 24–48 hours of warmth and flushing",
      "Use only a bland cleanser and barrier cream for two days",
      "No make-up for 24 hours",
      "Strict SPF 50 for two weeks",
    ],
    contraindications: [
      "Pregnancy or breastfeeding",
      "Active acne flare or infection in the treatment area",
      "Keloid scarring tendency",
      "Isotretinoin within six months",
    ],
    concerns: ["Fine lines", "Laxity", "Enlarged pores", "Dullness"],
    downtime: "24–48 hours of flushing",
    sessionsAdvised: "3 sessions, 4 weeks apart",
    imageUrl: "/media/treatment-skin-01.svg",
    isFeatured: true,
    displayOrder: 4,
  },
  {
    slug: "chemical-peels",
    name: "Chemical Peels",
    category: "SKIN",
    priceCents: 28_000,
    priceMaxCents: 60_000,
    durationMinutes: 45,
    shortDescription:
      "Medium-depth peels formulated for pigment and texture, with a controlled recovery you can plan around.",
    description:
      "We hold a graduated peel library — mandelic for sensitive and darker skin, glycolic for texture, a modified Jessner for stubborn melasma — so depth can be matched to your tolerance rather than to a fixed protocol. Priming with tyrosinase inhibitors for two weeks beforehand is non-negotiable in pigmented skin; it is what separates a clear result from post-inflammatory rebound.\n\nExpect three to five days of light flaking rather than dramatic sheeting. Most patients schedule a peel on a Thursday and are camera-ready by Monday.",
    benefits: [
      "Evens pigmentation and post-acne marks",
      "Refines texture and dulls the appearance of pores",
      "Accelerates cell turnover safely",
      "Depth tailored to skin type and tolerance",
    ],
    aftercare: [
      "Do not pick or pull flaking skin",
      "Barrier cream four times daily for five days",
      "SPF 50 and a wide-brimmed hat for two weeks",
      "Restart retinoids only when flaking has fully settled",
    ],
    contraindications: [
      "Pregnancy (for medium-depth formulations)",
      "Active herpes simplex outbreak",
      "Recent laser or waxing in the area",
      "Isotretinoin within six months",
    ],
    concerns: ["Pigmentation", "Acne", "Dullness", "Acne scarring"],
    downtime: "3–5 days of light flaking",
    sessionsAdvised: "3–6 sessions, 3 weeks apart",
    imageUrl: "/media/treatment-skin-02.svg",
    isFeatured: false,
    displayOrder: 5,
  },
  {
    slug: "laser-therapy",
    name: "Laser Therapy",
    category: "LASER",
    priceCents: 60_000,
    priceMaxCents: 180_000,
    durationMinutes: 60,
    shortDescription:
      "Fractional and vascular platforms for resurfacing, redness and pigment — settings calibrated to your skin type, never a preset.",
    description:
      "Our laser suite runs three platforms: a non-ablative fractional 1927nm for pigment and tone, a 1550nm for texture and scarring, and a long-pulsed Nd:YAG for vessels and rosacea. Test patching is standard for Fitzpatrick IV and above, and every session begins with a re-consent and a photograph.\n\nBecause we choose energy conservatively and stack sessions instead, recovery stays predictable: two to three days of sandpaper texture and a bronzing of pigment as it lifts to the surface.",
    benefits: [
      "Clears sun damage, freckling and melasma",
      "Reduces visible vessels and background redness",
      "Refines acne scarring and texture",
      "Test-patched for darker skin types",
    ],
    aftercare: [
      "Cool compresses for the first evening",
      "Expect a bronzed, sandpaper texture for 2–3 days",
      "No exercise, heat or alcohol for 48 hours",
      "Absolute sun avoidance for two weeks",
    ],
    contraindications: [
      "Recent sun exposure or active tan",
      "Pregnancy",
      "Photosensitising medication",
      "Isotretinoin within twelve months",
    ],
    concerns: ["Pigmentation", "Redness", "Acne scarring", "Fine lines"],
    downtime: "2–3 days",
    sessionsAdvised: "3 sessions, 4–6 weeks apart",
    imageUrl: "/media/treatment-laser-01.svg",
    isFeatured: true,
    displayOrder: 6,
  },
  {
    slug: "acne-treatment",
    name: "Acne Treatment",
    category: "SKIN",
    priceCents: 24_000,
    priceMaxCents: 48_000,
    durationMinutes: 45,
    shortDescription:
      "A physician-led acne programme combining prescription therapy, in-clinic protocols and honest timelines.",
    description:
      "Acne is a medical condition and we treat it as one. Your first visit is a full consultation: lesion mapping, hormonal and dietary history, review of anything you have already tried. From there we build a plan that usually pairs prescription topicals — or oral therapy where indicated — with in-clinic salicylic protocols, blue light and gentle extraction.\n\nWe are candid about time: inflammatory lesions typically settle within eight to twelve weeks, while post-inflammatory marks take longer. You will have a named clinician for the whole course and a review every four weeks.",
    benefits: [
      "Reduces active inflammatory lesions",
      "Calms oil production and follicular congestion",
      "Prevents the scarring that acne leaves behind",
      "Prescription support where clinically indicated",
    ],
    aftercare: [
      "Follow the prescribed regimen exactly — do not double up",
      "Introduce actives slowly and expect an adjustment phase",
      "Non-comedogenic SPF every morning",
      "Attend the four-week review even if things are improving",
    ],
    contraindications: [
      "Pregnancy (restricts several prescription options)",
      "Known allergy to prescribed agents",
      "Active bacterial skin infection requiring urgent care",
    ],
    concerns: ["Acne", "Enlarged pores", "Acne scarring", "Redness"],
    downtime: "None",
    sessionsAdvised: "Every 4 weeks for 3 months",
    imageUrl: "/media/treatment-skin-03.svg",
    isFeatured: false,
    displayOrder: 7,
  },
  {
    slug: "body-contouring",
    name: "Body Contouring",
    category: "BODY",
    priceCents: 90_000,
    priceMaxCents: 260_000,
    durationMinutes: 90,
    shortDescription:
      "Cryolipolysis and radiofrequency for pockets that resist training — measured, photographed and reviewed at twelve weeks.",
    description:
      "Contouring is for discrete, pinchable pockets in people already close to their goal — flanks, submental fullness, the lower abdomen. We are direct about candidacy at consultation, because the treatment cannot substitute for weight loss and we would rather decline than disappoint.\n\nWhere it is appropriate, cryolipolysis reduces the treated pocket by roughly twenty to twenty-five percent per cycle, and we often pair it with radiofrequency to tighten the overlying skin. Circumference and standardised photographs are taken at baseline, week six and week twelve.",
    benefits: [
      "Reduces localised fat without surgery or anaesthesia",
      "Tightens overlying skin when paired with radiofrequency",
      "No incisions, no recovery time",
      "Progress documented with imaging and measurement",
    ],
    aftercare: [
      "Expect numbness and tenderness in the area for 1–2 weeks",
      "Massage the treated pocket daily for five minutes",
      "Maintain hydration and usual activity",
      "Final result assessed at twelve weeks",
    ],
    contraindications: [
      "Pregnancy or breastfeeding",
      "Cryoglobulinaemia or cold urticaria",
      "Hernia at the treatment site",
      "Significant weight fluctuation in the last six months",
    ],
    concerns: ["Body contour", "Double chin", "Laxity"],
    downtime: "None; 1–2 weeks of tenderness",
    sessionsAdvised: "1–3 cycles per area",
    imageUrl: "/media/treatment-body-01.svg",
    isFeatured: true,
    displayOrder: 8,
  },
  {
    slug: "polynucleotide-therapy",
    name: "Polynucleotide Therapy",
    category: "SKIN",
    priceCents: 48_000,
    durationMinutes: 45,
    shortDescription:
      "Regenerative injectable that improves skin quality and periorbital crepiness without adding volume.",
    description:
      "Polynucleotides are purified DNA fragments that signal fibroblasts to behave younger. Unlike filler they add no volume; what changes is the quality of the tissue — hydration, elasticity, the fine crepe under the eye that nothing topical reaches.\n\nWe place them superficially across the mid-face and periorbital region in a course of three, two to three weeks apart. It is our most requested treatment among patients who want to look well rather than different.",
    benefits: [
      "Improves under-eye crepiness and dark circles",
      "Increases skin elasticity and hydration",
      "Adds no volume — no risk of a treated look",
      "Excellent adjunct before or after laser",
    ],
    aftercare: [
      "Small bumps settle within a few hours",
      "Avoid make-up for 12 hours",
      "No exercise or heat for 24 hours",
    ],
    contraindications: ["Pregnancy or breastfeeding", "Fish allergy", "Active infection in the area"],
    concerns: ["Fine lines", "Dehydration", "Laxity"],
    downtime: "A few hours of small bumps",
    sessionsAdvised: "3 sessions, 2–3 weeks apart",
    imageUrl: "/media/treatment-skin-04.svg",
    isFeatured: false,
    displayOrder: 9,
  },
  {
    slug: "intravenous-nutrition",
    name: "Intravenous Nutrition",
    category: "WELLNESS",
    priceCents: 35_000,
    priceMaxCents: 65_000,
    durationMinutes: 60,
    shortDescription:
      "Physician-prescribed IV micronutrient therapy, offered only after bloodwork demonstrates a need.",
    description:
      "We offer intravenous vitamin and mineral therapy, but only on the basis of bloods. Every patient is screened for renal function, G6PD status where relevant, and actual deficiency before a single bag is hung — a step most clinics skip.\n\nWhere there is a genuine deficit, the effect on energy, recovery and skin quality can be significant. Where there is not, we will tell you so and refund the consultation.",
    benefits: [
      "Corrects demonstrated micronutrient deficiency",
      "Supports recovery, energy and skin quality",
      "Prescribed against your own bloodwork",
      "Administered by a registered nurse throughout",
    ],
    aftercare: [
      "Keep the cannula site dry for a few hours",
      "Drink water freely",
      "Bloods repeated at six weeks to confirm response",
    ],
    contraindications: [
      "Renal impairment",
      "Cardiac failure",
      "G6PD deficiency (for high-dose ascorbate)",
      "Pregnancy without obstetric clearance",
    ],
    concerns: ["Dullness", "Hair loss", "Dehydration"],
    downtime: "None",
    sessionsAdvised: "As indicated by bloodwork",
    imageUrl: "/media/treatment-wellness-01.svg",
    isFeatured: false,
    displayOrder: 10,
  },
  {
    slug: "profhilo-bio-remodelling",
    name: "Profhilo Bio-Remodelling",
    category: "INJECTABLES",
    priceCents: 72_000,
    durationMinutes: 40,
    shortDescription:
      "Stabilised hyaluronic acid spread across five points per side to hydrate and lift tissue from within.",
    description:
      "Bio-remodelling sits between skincare and filler. A highly concentrated, thermally stabilised hyaluronic acid is placed at five fixed points per side, where it spreads through the subcutis and draws water into the tissue while stimulating four types of collagen and elastin.\n\nThe change is one of quality and subtle lift rather than shape. Two sessions a month apart, then twice yearly. It is the treatment we recommend to patients in their forties and fifties who say they do not want to look “done”.",
    benefits: [
      "Improves hydration and skin bounce across the whole face",
      "Provides subtle lift without changing proportion",
      "Only ten injection points — quick and comfortable",
      "Excellent for neck, décolletage and hands",
    ],
    aftercare: [
      "Small blebs settle within 24 hours",
      "Do not massage the injection points",
      "Avoid heat and exercise for 24 hours",
    ],
    contraindications: [
      "Pregnancy or breastfeeding",
      "Autoimmune flare",
      "Active infection at the injection site",
    ],
    concerns: ["Dehydration", "Laxity", "Fine lines"],
    downtime: "24 hours",
    sessionsAdvised: "2 sessions, 4 weeks apart, then twice yearly",
    imageUrl: "/media/treatment-injectables-03.svg",
    isFeatured: false,
    displayOrder: 11,
  },
  {
    slug: "laser-hair-removal",
    name: "Laser Hair Removal",
    category: "LASER",
    priceCents: 18_000,
    priceMaxCents: 90_000,
    durationMinutes: 45,
    shortDescription:
      "Long-pulsed Nd:YAG and diode hair reduction, safe across the full range of skin tones.",
    description:
      "Two wavelengths let us treat safely regardless of skin tone: an 810nm diode for lighter skin and coarse hair, and a long-pulsed 1064nm Nd:YAG that bypasses epidermal melanin entirely for Fitzpatrick IV–VI.\n\nHair grows in cycles, so a course of six to eight sessions spaced four to six weeks apart is required to catch each follicle in anagen. Contact cooling makes the experience closer to a warm snap than a burn.",
    benefits: [
      "Permanent reduction of 70–90% after a full course",
      "Safe for deeper skin tones with the correct wavelength",
      "Ends ingrown hairs and folliculitis",
      "Contact cooling for comfort throughout",
    ],
    aftercare: [
      "Expect follicular redness for a few hours",
      "No heat, sauna or exercise for 24 hours",
      "SPF 50 on exposed areas",
      "Do not wax or pluck between sessions — shave only",
    ],
    contraindications: [
      "Active tan or recent sun exposure",
      "Photosensitising medication",
      "Pregnancy",
      "Tattoo within the treatment field",
    ],
    concerns: ["Enlarged pores", "Redness"],
    downtime: "None",
    sessionsAdvised: "6–8 sessions, 4–6 weeks apart",
    imageUrl: "/media/treatment-laser-02.svg",
    isFeatured: false,
    displayOrder: 12,
  },
];

export const featuredTreatments = treatments.filter((treatment) => treatment.isFeatured);

export function treatmentBySlug(slug: string): TreatmentSeed | undefined {
  return treatments.find((treatment) => treatment.slug === slug);
}

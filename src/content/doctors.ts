/**
 * The practitioner roster. Seeded into the database and used as the fallback for
 * `/doctors` when the database is empty.
 */

export type DoctorSeed = {
  slug: string;
  name: string;
  title: string;
  specialty: string;
  specialties: string[];
  experienceYears: number;
  shortBio: string;
  biography: string;
  photoUrl: string;
  languages: string[];
  consultationFeeCents: number;
  displayOrder: number;
  certifications: { name: string; issuer?: string; year?: number }[];
  /** 0 = Sunday. Recurring weekly clinic hours. */
  availability: { dayOfWeek: number; startTime: string; endTime: string }[];
  /** Treatment slugs this practitioner performs. */
  treatments: string[];
};

const WEEKDAY_CLINIC = [
  { dayOfWeek: 1, startTime: "09:00", endTime: "17:00" },
  { dayOfWeek: 2, startTime: "09:00", endTime: "17:00" },
  { dayOfWeek: 3, startTime: "09:00", endTime: "17:00" },
  { dayOfWeek: 4, startTime: "10:00", endTime: "19:00" },
  { dayOfWeek: 5, startTime: "09:00", endTime: "16:00" },
];

export const doctors: DoctorSeed[] = [
  {
    slug: "elena-marchetti",
    name: "Dr Elena Marchetti",
    title: "Medical Director",
    specialty: "Facial aesthetics & regenerative medicine",
    specialties: ["Injectables", "Facial anatomy", "Regenerative medicine"],
    experienceYears: 18,
    shortBio:
      "Founder of the Maison and one of the few practitioners in the city teaching cadaveric facial anatomy to other injectors.",
    biography:
      "Dr Elena Marchetti founded Maison Esthétique in 2014 after a decade in reconstructive dermatology at Policlinico Gemelli in Rome. She holds a doctorate in dermatology from Sapienza and completed a fellowship in facial anatomy at the University of Zurich, where she now returns twice a year as visiting faculty on the cadaveric injectables course.\n\nHer clinical philosophy is restraint. She is known for turning patients away when a treatment will not serve them, and for a technique that works on structure — bone, ligament, deep fat — rather than chasing surface lines. Patients travel from across the region for her assessment alone.\n\nElena sits on the editorial board of the Journal of Aesthetic Dermatology and has co-authored eleven peer-reviewed papers on hyaluronic acid rheology and vascular safety.",
    photoUrl: "/media/doctor-01.svg",
    languages: ["English", "Italian", "French"],
    consultationFeeCents: 25_000,
    displayOrder: 1,
    certifications: [
      { name: "MD, Dermatology", issuer: "Sapienza University of Rome", year: 2007 },
      { name: "Fellowship in Facial Anatomy", issuer: "University of Zurich", year: 2011 },
      { name: "Board Certified — European Board of Dermatology", year: 2009 },
      { name: "Advanced Injectables Trainer", issuer: "Allergan Medical Institute", year: 2016 },
    ],
    availability: [
      { dayOfWeek: 2, startTime: "09:00", endTime: "17:00" },
      { dayOfWeek: 3, startTime: "09:00", endTime: "17:00" },
      { dayOfWeek: 4, startTime: "10:00", endTime: "19:00" },
      { dayOfWeek: 6, startTime: "10:00", endTime: "15:00" },
    ],
    treatments: [
      "botox",
      "dermal-fillers",
      "polynucleotide-therapy",
      "profhilo-bio-remodelling",
      "skin-rejuvenation",
    ],
  },
  {
    slug: "adam-osei",
    name: "Dr Adam Osei",
    title: "Consultant Dermatologist",
    specialty: "Medical dermatology & laser",
    specialties: ["Laser", "Pigmentation", "Acne"],
    experienceYears: 14,
    shortBio:
      "Laser lead, with a particular research interest in treating pigmentation safely in Fitzpatrick IV–VI skin.",
    biography:
      "Dr Adam Osei trained in dermatology at King's College Hospital in London before specialising in laser and light-based therapy. He leads our laser suite and set the test-patching protocols that every practitioner here follows for deeper skin tones.\n\nHis research on non-ablative fractional resurfacing in Fitzpatrick IV–VI skin — published in Lasers in Surgery and Medicine — challenged the prevailing view that these platforms carried unacceptable risk of post-inflammatory hyperpigmentation when properly primed. It is the reason we treat pigmentation in skin of colour that other clinics decline.\n\nAdam runs the clinic's acne programme and holds an honorary teaching post at the medical school.",
    photoUrl: "/media/doctor-02.svg",
    languages: ["English", "Twi"],
    consultationFeeCents: 22_000,
    displayOrder: 2,
    certifications: [
      { name: "MBBS", issuer: "University of Ghana Medical School", year: 2010 },
      { name: "MRCP (Dermatology)", issuer: "Royal College of Physicians", year: 2015 },
      {
        name: "Certificate in Laser & Light Therapy",
        issuer: "British Medical Laser Association",
        year: 2017,
      },
    ],
    availability: [
      { dayOfWeek: 1, startTime: "09:00", endTime: "17:00" },
      { dayOfWeek: 2, startTime: "09:00", endTime: "17:00" },
      { dayOfWeek: 4, startTime: "09:00", endTime: "17:00" },
      { dayOfWeek: 5, startTime: "09:00", endTime: "16:00" },
    ],
    treatments: [
      "laser-therapy",
      "laser-hair-removal",
      "chemical-peels",
      "acne-treatment",
      "skin-rejuvenation",
    ],
  },
  {
    slug: "yuki-tanaka",
    name: "Dr Yuki Tanaka",
    title: "Aesthetic Physician",
    specialty: "Skin quality & bio-remodelling",
    specialties: ["Bio-remodelling", "Microneedling", "Skin health"],
    experienceYears: 11,
    shortBio:
      "Builds long-term skin programmes and is the clinician most patients see between their injectable appointments.",
    biography:
      "Dr Yuki Tanaka came to aesthetics from general practice, and it shows in how she consults: thoroughly, and with an interest in sleep, nutrition and stress that most aesthetic clinicians skip past.\n\nShe designed the Maison's twelve-week skin programme, which pairs in-clinic radiofrequency microneedling and polynucleotides with a prescription regimen reviewed monthly. Patients on the programme are photographed under standardised lighting at each visit, and Yuki will show you the images whether or not they flatter the plan.\n\nShe trained at Keio University and holds a diploma in clinical dermatology from Queen Mary University of London.",
    photoUrl: "/media/doctor-03.svg",
    languages: ["English", "Japanese"],
    consultationFeeCents: 18_000,
    displayOrder: 3,
    certifications: [
      { name: "MD", issuer: "Keio University School of Medicine", year: 2013 },
      {
        name: "Diploma in Clinical Dermatology",
        issuer: "Queen Mary University of London",
        year: 2018,
      },
      { name: "Advanced Microneedling Certification", year: 2019 },
    ],
    availability: WEEKDAY_CLINIC,
    treatments: [
      "skin-rejuvenation",
      "hydrafacial",
      "polynucleotide-therapy",
      "profhilo-bio-remodelling",
      "chemical-peels",
      "acne-treatment",
    ],
  },
  {
    slug: "sofia-almeida",
    name: "Sofia Almeida",
    title: "Lead Aesthetic Nurse",
    specialty: "Advanced facials & body contouring",
    specialties: ["Hydrafacial", "Body contouring", "IV therapy"],
    experienceYears: 9,
    shortBio:
      "Registered nurse prescriber who runs the facial and contouring suites and supervises all IV therapy.",
    biography:
      "Sofia Almeida is a registered nurse independent prescriber with nine years in medical aesthetics and a background in intensive care — which is exactly the experience you want in the person supervising intravenous therapy.\n\nShe runs the Maison's facial and body contouring suites, and is the clinician most patients meet first. Her Hydrafacial protocol, built around a bespoke booster selection and LED finish, is the clinic's most requested single treatment.\n\nSofia is certified in cryolipolysis and radiofrequency contouring, and holds the NMC independent prescribing qualification.",
    photoUrl: "/media/doctor-04.svg",
    languages: ["English", "Portuguese", "Spanish"],
    consultationFeeCents: 0,
    displayOrder: 4,
    certifications: [
      { name: "BSc (Hons) Nursing", issuer: "University of Lisbon", year: 2015 },
      { name: "Independent Nurse Prescriber (V300)", year: 2021 },
      { name: "Certified Cryolipolysis Practitioner", year: 2020 },
    ],
    availability: [
      { dayOfWeek: 1, startTime: "09:00", endTime: "18:00" },
      { dayOfWeek: 3, startTime: "09:00", endTime: "18:00" },
      { dayOfWeek: 4, startTime: "10:00", endTime: "19:00" },
      { dayOfWeek: 5, startTime: "09:00", endTime: "17:00" },
      { dayOfWeek: 6, startTime: "10:00", endTime: "17:00" },
    ],
    treatments: [
      "hydrafacial",
      "body-contouring",
      "intravenous-nutrition",
      "laser-hair-removal",
      "chemical-peels",
    ],
  },
];

export function doctorBySlug(slug: string): DoctorSeed | undefined {
  return doctors.find((doctor) => doctor.slug === slug);
}

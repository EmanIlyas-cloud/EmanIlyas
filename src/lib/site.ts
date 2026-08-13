import { clientEnv } from "@/lib/env";

export const siteConfig = {
  name: "Maison Esthétique",
  shortName: "Maison",
  tagline: "The art of considered beauty",
  description:
    "Maison Esthétique is a physician-led aesthetic clinic offering injectables, advanced facials, laser and body contouring — delivered with clinical rigour and quiet luxury.",
  url: clientEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, ""),
  locale: "en_US",
  keywords: [
    "aesthetic clinic",
    "medical aesthetics",
    "botox",
    "dermal fillers",
    "hydrafacial",
    "skin rejuvenation",
    "laser therapy",
    "body contouring",
    "luxury skin clinic",
  ],
  contact: {
    phone: "+1 (555) 018-2200",
    phoneHref: "tel:+15550182200",
    whatsapp: clientEnv.NEXT_PUBLIC_WHATSAPP_NUMBER,
    email: "concierge@maison-esthetique.com",
    address: {
      street: "18 Rue Saint-Honoré, Suite 400",
      locality: "New York",
      region: "NY",
      postalCode: "10012",
      country: "US",
      formatted: "18 Rue Saint-Honoré, Suite 400, New York, NY 10012",
    },
    geo: { lat: 40.7233, lng: -74.0021 },
    hours: [
      { day: "Monday – Friday", value: "09:00 – 19:00" },
      { day: "Saturday", value: "10:00 – 17:00" },
      { day: "Sunday", value: "By appointment" },
    ],
    /** schema.org openingHoursSpecification friendly form. */
    openingHours: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "19:00",
      },
      { days: ["Saturday"], opens: "10:00", closes: "17:00" },
    ],
  },
  social: {
    instagram: "https://instagram.com/maisonesthetique",
    facebook: "https://facebook.com/maisonesthetique",
    linkedin: "https://linkedin.com/company/maisonesthetique",
    youtube: "https://youtube.com/@maisonesthetique",
  },
  founded: 2014,
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export const primaryNav: NavItem[] = [
  {
    label: "Treatments",
    href: "/treatments",
    description: "The full menu, by concern and modality.",
    children: [
      { label: "All treatments", href: "/treatments", description: "Browse the complete menu" },
      {
        label: "Injectables",
        href: "/treatments?category=INJECTABLES",
        description: "Botox, fillers, biostimulators",
      },
      {
        label: "Facials",
        href: "/treatments?category=FACIALS",
        description: "Hydrafacial and bespoke protocols",
      },
      { label: "Skin", href: "/treatments?category=SKIN", description: "Peels, acne, pigmentation" },
      {
        label: "Laser",
        href: "/treatments?category=LASER",
        description: "Resurfacing and vascular lasers",
      },
      {
        label: "Body",
        href: "/treatments?category=BODY",
        description: "Contouring and skin tightening",
      },
    ],
  },
  { label: "Services", href: "/services", description: "How care is delivered at the Maison." },
  { label: "Practitioners", href: "/doctors", description: "Our physician-led team." },
  {
    label: "Results",
    href: "/gallery",
    description: "Before and after, unretouched.",
    children: [
      { label: "Gallery", href: "/gallery", description: "Before and after archive" },
      { label: "Testimonials", href: "/testimonials", description: "In our patients' words" },
    ],
  },
  { label: "Journal", href: "/blog", description: "Evidence-led writing on skin and ageing." },
  {
    label: "Maison",
    href: "/about",
    description: "The clinic, the philosophy, the team.",
    children: [
      { label: "About", href: "/about", description: "Our story and standards" },
      { label: "FAQ", href: "/faq", description: "Answers before you ask" },
      { label: "Contact", href: "/contact", description: "Visit or write to us" },
    ],
  },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Treatments",
    items: [
      { label: "Injectables", href: "/treatments?category=INJECTABLES" },
      { label: "Facials", href: "/treatments?category=FACIALS" },
      { label: "Skin health", href: "/treatments?category=SKIN" },
      { label: "Laser", href: "/treatments?category=LASER" },
      { label: "Body contouring", href: "/treatments?category=BODY" },
      { label: "Wellness", href: "/treatments?category=WELLNESS" },
    ],
  },
  {
    title: "Maison",
    items: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Practitioners", href: "/doctors" },
      { label: "Results", href: "/gallery" },
      { label: "Journal", href: "/blog" },
    ],
  },
  {
    title: "Patients",
    items: [
      { label: "Book a consultation", href: "/book" },
      { label: "Patient portal", href: "/dashboard" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms & conditions", href: "/terms" },
      { label: "Accessibility", href: "/terms#accessibility" },
      { label: "Cookie preferences", href: "/privacy#cookies" },
    ],
  },
];

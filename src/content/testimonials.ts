export type TestimonialSeed = {
  authorName: string;
  rating: number;
  title: string;
  body: string;
  treatmentSlug?: string;
  doctorSlug?: string;
  isFeatured: boolean;
  daysAgo: number;
};

export const testimonials: TestimonialSeed[] = [
  {
    authorName: "Amara O.",
    rating: 5,
    title: "The first clinic that told me to wait",
    body: "I went in expecting to be sold a course of four things. Instead Dr Marchetti spent forty minutes explaining why the treatment I had asked for would not address what was actually bothering me, and sent me away with a skincare plan and a follow-up in six weeks. When I did eventually have filler, it was a fraction of what I had budgeted for and nobody has guessed.",
    treatmentSlug: "dermal-fillers",
    doctorSlug: "elena-marchetti",
    isFeatured: true,
    daysAgo: 12,
  },
  {
    authorName: "Priya S.",
    rating: 5,
    title: "Melasma, finally",
    body: "Three clinics had declined to treat my melasma because of my skin tone. Dr Osei explained exactly which wavelength he would use and why, insisted on four weeks of priming before touching me, and test patched first. Five sessions in and my pigmentation is the lightest it has been in nine years. I cannot overstate the difference it has made.",
    treatmentSlug: "laser-therapy",
    doctorSlug: "adam-osei",
    isFeatured: true,
    daysAgo: 26,
  },
  {
    authorName: "Marcus L.",
    rating: 5,
    title: "Measured, not guessed",
    body: "What sold me was the photography. Standardised lighting, same position, same distance, every single visit — so at week eight there was no arguing about whether it was working. Dr Tanaka also showed me the one image where progress had stalled, which is not something a clinic trying to keep my money would do.",
    treatmentSlug: "skin-rejuvenation",
    doctorSlug: "yuki-tanaka",
    isFeatured: true,
    daysAgo: 34,
  },
  {
    authorName: "Chloé B.",
    rating: 5,
    title: "An hour of genuine calm",
    body: "I book a Hydrafacial with Sofia before anything important and it has never once let me down. No redness, no adjustment period, and my skin looks like I have slept for a week. The room is quiet, the treatment is unhurried, and there is no attempt to upsell me on the way out.",
    treatmentSlug: "hydrafacial",
    doctorSlug: "sofia-almeida",
    isFeatured: true,
    daysAgo: 41,
  },
  {
    authorName: "Daniel K.",
    rating: 5,
    title: "They turned me away, and I came back",
    body: "I asked about body contouring and was told plainly that I was not a good candidate and should come back if I got closer to my goal. No consultation fee taken. I lost eleven kilos over the following year, returned, and had two cycles on my flanks that did exactly what they said. That first honest no is why I trusted the eventual yes.",
    treatmentSlug: "body-contouring",
    doctorSlug: "sofia-almeida",
    isFeatured: true,
    daysAgo: 58,
  },
  {
    authorName: "Ines M.",
    rating: 5,
    title: "Still recognisably me",
    body: "I am forty-eight and had been putting off injectables for years because everyone I knew who had them looked subtly wrong afterwards. Two sessions of bio-remodelling later, my sister asked what moisturiser I had changed. That is precisely the outcome I wanted and could not find anywhere else.",
    treatmentSlug: "profhilo-bio-remodelling",
    doctorSlug: "elena-marchetti",
    isFeatured: true,
    daysAgo: 63,
  },
  {
    authorName: "Tomás R.",
    rating: 4,
    title: "Slower than I hoped, but it worked",
    body: "The acne programme took the full twelve weeks and there was a difficult patch around week five where things looked worse. Dr Osei had warned me about exactly that, which is the only reason I did not give up. Clear now for the first time since I was nineteen. Four stars only because I wish someone had convinced me to start years earlier.",
    treatmentSlug: "acne-treatment",
    doctorSlug: "adam-osei",
    isFeatured: false,
    daysAgo: 72,
  },
  {
    authorName: "Hannah W.",
    rating: 5,
    title: "The under-eye result I had given up on",
    body: "Two clinics had offered me tear trough filler and both times I walked out uneasy. Dr Tanaka suggested polynucleotides instead, explained that they add no volume, and the crepiness under my eyes has genuinely improved. It is a subtle change and it is the right one.",
    treatmentSlug: "polynucleotide-therapy",
    doctorSlug: "yuki-tanaka",
    isFeatured: true,
    daysAgo: 88,
  },
  {
    authorName: "Grace A.",
    rating: 5,
    title: "Aftercare they actually mean",
    body: "I was given a direct clinical number and, when I panicked about swelling on day two, someone answered at nine in the evening and talked me through it calmly. It was completely normal. That single phone call is worth more than any amount of marble in a waiting room.",
    treatmentSlug: "dermal-fillers",
    isFeatured: false,
    daysAgo: 104,
  },
  {
    authorName: "Beatrice N.",
    rating: 5,
    title: "Bloodwork before the drip",
    body: "I asked about IV vitamin therapy and was told I would need bloods first. They came back essentially normal, and Sofia told me straight out that I would be paying for expensive urine. I have never had a clinic decline to sell me something so cheerfully. When I did need iron support later, I knew exactly who to trust.",
    treatmentSlug: "intravenous-nutrition",
    doctorSlug: "sofia-almeida",
    isFeatured: false,
    daysAgo: 121,
  },
  {
    authorName: "Olivia T.",
    rating: 5,
    title: "Peels done properly",
    body: "The priming regimen beforehand was two weeks of homework and it made all the difference — no rebound pigmentation at all, which is what had happened to me at a previous clinic. Four sessions and my post-acne marks have almost entirely gone.",
    treatmentSlug: "chemical-peels",
    doctorSlug: "adam-osei",
    isFeatured: false,
    daysAgo: 139,
  },
  {
    authorName: "Farah H.",
    rating: 5,
    title: "Quietly excellent",
    body: "No music, no scented candles, no one calling me hun. Just very good clinicians in a very calm room who explain what they are doing and why. I have been coming for three years and have sent my mother, my sister and two colleagues.",
    isFeatured: true,
    daysAgo: 156,
  },
];

/** Short pull-quotes used in the home page marquee. */
export const pullQuotes = [
  "The first clinic that told me to wait.",
  "Still recognisably me.",
  "Measured, not guessed.",
  "They turned me away, and I came back.",
  "Bloodwork before the drip.",
  "Quietly excellent.",
] as const;

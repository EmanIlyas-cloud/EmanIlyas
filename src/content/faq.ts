export type FaqSeed = {
  question: string;
  answer: string;
  category: string;
  displayOrder: number;
};

export const FAQ_CATEGORIES = [
  "Before your visit",
  "Treatments",
  "Safety",
  "Payment & policy",
] as const;

export const faqs: FaqSeed[] = [
  {
    question: "Do I need a consultation before treatment?",
    answer:
      "Yes, for every injectable, laser or programme-based treatment. The consultation is a full medical assessment — history, medication review, photography and a written plan — and it is where we decide together whether treatment is appropriate at all. Facials and IV therapy can be booked directly, though we still take a health questionnaire on arrival.",
    category: "Before your visit",
    displayOrder: 1,
  },
  {
    question: "How should I prepare for my appointment?",
    answer:
      "Arrive with clean skin and no make-up if you can. Avoid alcohol for 24 hours before injectables, and pause blood-thinning supplements such as fish oil, vitamin E and high-dose ibuprofen for three days if your doctor has confirmed it is safe to do so. Bring a list of any prescription medication.",
    category: "Before your visit",
    displayOrder: 2,
  },
  {
    question: "How long does an appointment take?",
    answer:
      "Consultations run 30 to 45 minutes. Injectables take 30 to 60 minutes, facials an hour, laser sessions 45 to 60 minutes, and body contouring cycles up to 90 minutes. We build in generous time — you will not be rushed and you will not be double-booked.",
    category: "Before your visit",
    displayOrder: 3,
  },
  {
    question: "Will the results look obvious?",
    answer:
      "Not if we have done our job. Our house style is deliberately conservative: the smallest effective dose, treatment of structure rather than surface, and a review at two weeks to refine. If you want a more dramatic change than we think is wise, we will tell you honestly rather than take the booking.",
    category: "Treatments",
    displayOrder: 4,
  },
  {
    question: "How soon will I see results, and how long do they last?",
    answer:
      "Botulinum toxin begins at day three and peaks at day fourteen, lasting three to four months. Fillers are immediate, settling over two weeks and lasting nine to eighteen months depending on the site. Facials show the same afternoon. Collagen-stimulating treatments such as microneedling and polynucleotides build over eight to twelve weeks.",
    category: "Treatments",
    displayOrder: 5,
  },
  {
    question: "Is treatment painful?",
    answer:
      "Most patients describe injectables as a brief pinch; we offer topical anaesthetic and use cannula where the anatomy allows. Laser feels like a warm elastic snap with contact cooling. Facials are comfortable throughout. Tell your clinician at any point if you would like to pause.",
    category: "Treatments",
    displayOrder: 6,
  },
  {
    question: "Can I have treatment while pregnant or breastfeeding?",
    answer:
      "Injectables, medium-depth peels, laser and body contouring are not offered during pregnancy or breastfeeding. Hydrafacials, LED and bespoke hydrating facials are safe, and we are happy to build a pregnancy-appropriate skincare regimen for you in the meantime.",
    category: "Safety",
    displayOrder: 7,
  },
  {
    question: "Is laser treatment safe for deeper skin tones?",
    answer:
      "Yes, with the correct wavelength and preparation. Our laser lead specialises in treating Fitzpatrick IV–VI skin: we test patch as standard, prime with tyrosinase inhibitors for two to four weeks beforehand, and use a long-pulsed 1064nm Nd:YAG that bypasses epidermal melanin. We will decline treatment if you have a recent tan.",
    category: "Safety",
    displayOrder: 8,
  },
  {
    question: "What happens if something goes wrong?",
    answer:
      "Every patient is given a direct clinical contact number for the twenty-eight days after treatment. Hyaluronidase is kept on site as standard for filler complications, all practitioners hold current medical indemnity, and adverse events are recorded and reviewed at our monthly clinical governance meeting. Complications are rare, and they are our responsibility to resolve at no further cost.",
    category: "Safety",
    displayOrder: 9,
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Appointments can be moved or cancelled free of charge up to 24 hours ahead, either from your patient portal or by calling us. Inside 24 hours we retain 50 percent of the treatment fee, as the appointment time can rarely be filled. We waive this without question for illness and genuine emergencies.",
    category: "Payment & policy",
    displayOrder: 10,
  },
  {
    question: "Do you offer payment plans?",
    answer:
      "Yes. Treatment courses over $1,000 can be spread across three or six monthly instalments at no interest, arranged at consultation. We also hold prepaid course credit, which carries a ten percent saving against per-session pricing. All payments are processed securely by Stripe.",
    category: "Payment & policy",
    displayOrder: 11,
  },
  {
    question: "How is my medical information stored?",
    answer:
      "Clinical notes are encrypted at rest, access is restricted to the clinicians involved in your care, and every access is logged. We never share your data with advertisers or sell it. You can request an export or full erasure of your record at any time by writing to our concierge — see our privacy policy for detail.",
    category: "Payment & policy",
    displayOrder: 12,
  },
];

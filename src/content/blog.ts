export type BlogSeed = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  authorName: string;
  /** Days before "now" that this post was published. */
  publishedDaysAgo: number;
  readingMinutes: number;
  seoTitle: string;
  seoDescription: string;
};

export const BLOG_CATEGORIES = [
  "Injectables",
  "Skin science",
  "Laser",
  "Wellness",
  "At the Maison",
] as const;

export const posts: BlogSeed[] = [
  {
    title: "The case for under-treating",
    slug: "the-case-for-under-treating",
    excerpt:
      "Why our injectors reach for a smaller dose than you expect, and why the two-week review matters more than the first appointment.",
    content: `<p>There is a version of aesthetic medicine that treats the syringe as the unit of value: more product, more visible change, more obvious return on the money spent. It produces the faces you can identify across a restaurant.</p>
<p>We work the other way round. The first appointment aims for roughly seventy percent of the correction we think you will eventually want, and then we bring you back at fourteen days.</p>
<h2>Why the first dose should be small</h2>
<p>Botulinum toxin is easy to add and impossible to remove. If we place too much in the frontalis, you will spend three months unable to lift a brow, and no amount of apology fixes that. If we place slightly too little, we top up at the review appointment and you never know the difference.</p>
<p>Filler behaves the same way. Hyaluronic acid draws water for the first fortnight, so the face you see on the day is not the face you will have. Judging the endpoint at the moment of injection means judging it before the tissue has finished responding.</p>
<h2>What the review appointment is actually for</h2>
<p>Three things. First, we photograph you under the same standardised lighting as at baseline, which removes the memory bias that makes everyone think nothing has changed. Second, we assess movement, not just appearance at rest — a still photograph hides an asymmetry that animation reveals immediately. Third, we refine.</p>
<blockquote>The patients who look best are almost always the ones who came back twice for small adjustments, rather than once for a large one.</blockquote>
<h2>The uncomfortable part</h2>
<p>Under-treating means some patients leave the first appointment slightly underwhelmed. We have made peace with that, because the alternative — a patient who is overwhelmed and has to wait three months for it to wear off — is much worse.</p>
<p>If you are shopping on price per unit, this approach will look expensive. If you are shopping on the likelihood of still looking like yourself in five years, it is the cheapest thing we offer.</p>`,
    coverImage: "/media/journal-01.svg",
    category: "Injectables",
    tags: ["botox", "philosophy", "dosing"],
    authorName: "Dr Elena Marchetti",
    publishedDaysAgo: 6,
    readingMinutes: 5,
    seoTitle: "The case for under-treating with injectables",
    seoDescription:
      "Why conservative dosing and a two-week review produce better long-term aesthetic results than a single large treatment.",
  },
  {
    title: "Treating pigmentation in deeper skin tones",
    slug: "treating-pigmentation-in-deeper-skin-tones",
    excerpt:
      "Most clinics decline laser for Fitzpatrick IV–VI skin. With the right wavelength and four weeks of priming, that caution is misplaced.",
    content: `<p>Ask five clinics whether they will laser melasma in Fitzpatrick V skin and four will say no. The caution is understandable — post-inflammatory hyperpigmentation in richly melanised skin can be worse than the problem you set out to treat — but it has calcified into a blanket refusal that leaves a lot of patients untreated.</p>
<h2>Where the risk actually comes from</h2>
<p>Epidermal melanin is a competing chromophore. Fire a wavelength that melanin absorbs strongly, deposit heat where you did not intend it, and the melanocyte responds by making more pigment. The risk is real; it is also wavelength-dependent and largely avoidable.</p>
<p>A long-pulsed 1064nm Nd:YAG is absorbed poorly by melanin and well by the target. Non-ablative fractional 1927nm treats the epidermis at fluences low enough to avoid a bulk heating injury. Neither is the same proposition as an ablative resurfacing laser.</p>
<h2>Priming is not optional</h2>
<p>Four weeks of a tyrosinase inhibitor before the first session is the single largest determinant of outcome in our practice. It quiets the melanocyte before we provoke it. Patients who skip this step — or who arrive with a fresh tan — are rescheduled rather than treated.</p>
<ul>
<li>Four weeks of priming, minimum, with a documented regimen</li>
<li>Test patch at the intended settings, reviewed at seven days</li>
<li>Conservative fluence, stacked sessions rather than aggressive single passes</li>
<li>Absolute photoprotection for two weeks after each session</li>
</ul>
<h2>What results look like</h2>
<p>Slower than in lighter skin, and that is the honest answer. Where a Fitzpatrick II patient might clear in three sessions, we plan for five or six, spaced further apart. The endpoint is comparable; the road there is longer and requires more discipline from both sides.</p>
<p>Melasma in particular is a chronic condition, not a lesion to be removed. Anyone promising permanent clearance is either misinformed or selling something.</p>`,
    coverImage: "/media/journal-02.svg",
    category: "Laser",
    tags: ["laser", "pigmentation", "melasma", "skin of colour"],
    authorName: "Dr Adam Osei",
    publishedDaysAgo: 14,
    readingMinutes: 7,
    seoTitle: "Laser treatment for pigmentation in Fitzpatrick IV–VI skin",
    seoDescription:
      "How wavelength selection, priming and conservative fluence make laser treatment of melasma and pigmentation safe in deeper skin tones.",
  },
  {
    title: "What a twelve-week skin programme actually involves",
    slug: "what-a-twelve-week-skin-programme-involves",
    excerpt:
      "Collagen does not respond to single appointments. Here is the schedule, the home regimen and the honest timeline.",
    content: `<p>Patients often arrive asking for one treatment that will fix skin quality. There isn't one. Texture, firmness, pore appearance and tone are the output of a tissue that remodels over months, and the only interventions that change them are ones repeated across that timescale.</p>
<h2>Weeks 0–1: baseline</h2>
<p>Standardised photography under fixed lighting, plus imaging that separates pigment from vascular signal. We measure so that progress is evidence rather than impression. Prescription regimen starts: a retinoid at a tolerable strength, a tyrosinase inhibitor if pigment is a concern, and a barrier cream.</p>
<h2>Weeks 2, 6 and 10: in-clinic</h2>
<p>Radiofrequency microneedling, three sessions four weeks apart. Each session creates controlled columns of injury at a depth matched to your concern — shallower for pores and fine lines, deeper for scarring — and the radiofrequency component adds a tightening effect the needling alone does not achieve.</p>
<p>We infuse polynucleotides or growth factors immediately afterwards, while the channels are still open.</p>
<h2>Weeks 4, 8 and 12: review</h2>
<p>Photography repeated, regimen adjusted, retinoid strength escalated if tolerance allows. This is also where we catch the two most common problems: patients using the retinoid too enthusiastically and compromising their barrier, and patients quietly not using it at all.</p>
<h2>The honest timeline</h2>
<ul>
<li><strong>Week 4:</strong> skin feels smoother; nobody else notices yet</li>
<li><strong>Week 8:</strong> visible refinement in pore appearance and tone</li>
<li><strong>Week 12:</strong> measurable change in firmness; photographs diverge clearly from baseline</li>
<li><strong>Month 6:</strong> peak collagen response — after the programme has finished</li>
</ul>
<p>That last point surprises people. The remodelling continues for months after the final session, which is why we review at six months rather than declaring the result at twelve weeks.</p>`,
    coverImage: "/media/journal-03.svg",
    category: "Skin science",
    tags: ["microneedling", "collagen", "programme"],
    authorName: "Dr Yuki Tanaka",
    publishedDaysAgo: 24,
    readingMinutes: 6,
    seoTitle: "Inside a twelve-week medical skin programme",
    seoDescription:
      "The full schedule of a physician-led twelve-week skin programme: microneedling, polynucleotides, prescription regimen and realistic timelines.",
  },
  {
    title: "Retinoids: the only rule that matters",
    slug: "retinoids-the-only-rule-that-matters",
    excerpt:
      "Strength is the wrong variable to optimise. Frequency and barrier tolerance decide whether a retinoid works for you.",
    content: `<p>Every week someone asks us to prescribe a stronger retinoid. Almost nobody asks whether they are using their current one often enough, which is the question that determines the outcome.</p>
<h2>The mechanism, briefly</h2>
<p>Retinoids bind nuclear receptors and change gene transcription in keratinocytes and fibroblasts. That process is cumulative and slow: measurable dermal collagen change takes twelve weeks of consistent use, and the epidermal effects — turnover, pigment dispersal — take four to six.</p>
<p>None of that is accelerated meaningfully by doubling the concentration. It is comprehensively derailed by stopping for two weeks because your skin got irritated.</p>
<h2>What to actually do</h2>
<ol>
<li>Start at the lowest available strength, twice a week, at night</li>
<li>Apply to dry skin, then a bland moisturiser on top — not the other way round</li>
<li>Increase frequency, not strength, until you reach nightly use</li>
<li>Only once nightly use is comfortable, consider a step up</li>
<li>Never pair with an acid on the same night while establishing tolerance</li>
</ol>
<h2>The adjustment phase is not a reaction</h2>
<p>Mild flaking and a tight feeling in the first three weeks are expected. Burning, weeping, or a rash that spreads beyond where you applied it are not — stop and contact us. The distinction matters, because most people who abandon retinoids do so during a normal adjustment phase they were not warned about.</p>
<p>And wear sunscreen. A retinoid thins the stratum corneum while you are establishing tolerance; unprotected sun during that window undoes the pigment benefit you are working towards.</p>`,
    coverImage: "/media/journal-04.svg",
    category: "Skin science",
    tags: ["retinoid", "skincare", "regimen"],
    authorName: "Dr Yuki Tanaka",
    publishedDaysAgo: 38,
    readingMinutes: 5,
    seoTitle: "How to use a retinoid properly",
    seoDescription:
      "Why frequency and barrier tolerance matter more than concentration when building a retinoid into your regimen.",
  },
  {
    title: "Filler is architecture, not volume",
    slug: "filler-is-architecture-not-volume",
    excerpt:
      "Treating the line you can see is usually treating the wrong thing. A short primer on why we inject bone before surface.",
    content: `<p>A nasolabial fold is rarely a nasolabial problem. It is usually the visible consequence of mid-face support having descended — the deep medial cheek fat compartment losing volume, the maxilla resorbing beneath it — and the fold is where the resulting slack collects.</p>
<h2>Treat the cause, not the shadow</h2>
<p>Inject the fold directly and you can flatten it, at the cost of a heaviness around the mouth that reads immediately as filler. Rebuild the support above it and the fold softens as a consequence, using less product and looking like nothing was done.</p>
<p>The same logic applies across the face. A tear trough is often a mid-face issue. A jowl is often a mandibular one. Chasing the visible line is the single most common reason patients end up looking treated.</p>
<h2>Depth and product selection</h2>
<p>Rheology matters. A firm, highly cross-linked gel placed on the periosteum provides projection and holds its shape. A soft gel in the same position simply spreads. Put that firm gel superficially instead and you get palpable, sometimes visible, nodularity.</p>
<blockquote>Choosing the right product for the plane is a larger determinant of a natural result than choosing the right brand.</blockquote>
<h2>Safety is a protocol, not a skill</h2>
<p>Vascular occlusion is the complication that matters. We aspirate, we use cannula wherever the anatomy permits, we inject slowly and in small increments, and we keep hyaluronidase in the treatment room — not in a cupboard down the corridor. Every practitioner here has rehearsed the occlusion protocol in the last twelve months.</p>
<p>Ask any clinic what their protocol is. If the answer is vague, leave.</p>`,
    coverImage: "/media/journal-05.svg",
    category: "Injectables",
    tags: ["filler", "anatomy", "safety"],
    authorName: "Dr Elena Marchetti",
    publishedDaysAgo: 52,
    readingMinutes: 6,
    seoTitle: "Why dermal filler is architecture, not volume",
    seoDescription:
      "A primer on structural filler placement: treating mid-face support instead of surface lines, product rheology and vascular safety protocol.",
  },
  {
    title: "Sleep, cortisol and the skin you wake up in",
    slug: "sleep-cortisol-and-the-skin-you-wake-up-in",
    excerpt:
      "The least glamorous intervention in aesthetic medicine is also the one with the most consistent evidence behind it.",
    content: `<p>We spend a great deal of time on what goes onto skin and comparatively little on the physiology underneath it. That is a mistake, and the sleep literature is where it shows most clearly.</p>
<h2>What poor sleep does measurably</h2>
<p>Restricted sleep raises evening cortisol, and sustained cortisol elevation degrades collagen, impairs barrier recovery and slows wound healing. In controlled studies, transepidermal water loss after a barrier challenge recovers significantly more slowly in sleep-restricted subjects. Perceived attractiveness and health ratings by independent observers drop after two nights of restriction.</p>
<p>None of that is reversible with a serum.</p>
<h2>The practical part</h2>
<ul>
<li>Consistency of timing matters more than total duration — the same bedtime beats a longer lie-in</li>
<li>Light exposure in the first hour after waking anchors the rhythm more effectively than any evening intervention</li>
<li>Alcohol fragments the second half of the night even when it shortens sleep onset</li>
<li>A cool room beats almost every supplement in the category</li>
</ul>
<h2>Why we ask about it at consultation</h2>
<p>Because a patient sleeping five hours a night with high stress load will get less from a twelve-week collagen programme than one sleeping seven and a half, and it is dishonest to take their money without saying so. It is also the intervention that costs nothing.</p>
<p>We are not going to pretend this is the interesting part of aesthetic medicine. It is simply the part with the best evidence per unit of effort.</p>`,
    coverImage: "/media/journal-06.svg",
    category: "Wellness",
    tags: ["sleep", "cortisol", "longevity"],
    authorName: "Sofia Almeida",
    publishedDaysAgo: 70,
    readingMinutes: 4,
    seoTitle: "Sleep, cortisol and skin quality",
    seoDescription:
      "The evidence linking sleep restriction to collagen degradation, barrier recovery and visible skin quality — and what to do about it.",
  },
  {
    title: "How we decide to say no",
    slug: "how-we-decide-to-say-no",
    excerpt:
      "Roughly one in nine consultations at the Maison ends without a booking. An explanation of when and why.",
    content: `<p>We decline treatment in about eleven percent of consultations. It is worth explaining the reasoning, because being turned away from a clinic can feel like a judgement when it is usually the opposite.</p>
<h2>The clinical reasons</h2>
<p>Some are straightforward: pregnancy, active infection, isotretinoin within the exclusion window, an autoimmune condition in flare, anticoagulant therapy without clearance from the prescribing physician. These are not negotiable and they are not personal.</p>
<h2>The candidacy reasons</h2>
<p>Body contouring is the most common. It works on discrete pinchable pockets in people already close to their goal weight; it does not work as weight loss, and offering it as such would take money for a result we know will disappoint. Similarly, filler cannot substitute for the lift that only surgery provides, and we will refer rather than under-deliver.</p>
<h2>The harder conversations</h2>
<p>Occasionally a patient asks for something that would make them look worse — more volume in an already over-filled face, a shape that does not suit their bone structure, or a change driven by a photograph of somebody else. Sometimes what is being described is not an aesthetic concern at all, and the right thing is a gentle conversation and a referral.</p>
<blockquote>The clinics that never say no are not more capable. They are less discriminating.</blockquote>
<h2>What happens instead</h2>
<p>We refund the consultation fee where we cannot offer treatment, and we send a written summary of the reasoning, including anything we would want another clinician to know. You are welcome back whenever circumstances change.</p>`,
    coverImage: "/media/journal-07.svg",
    category: "At the Maison",
    tags: ["ethics", "consultation", "philosophy"],
    authorName: "Dr Elena Marchetti",
    publishedDaysAgo: 96,
    readingMinutes: 5,
    seoTitle: "When an aesthetic clinic should say no",
    seoDescription:
      "The clinical and candidacy reasons Maison Esthétique declines treatment, and what we offer instead.",
  },
  {
    title: "Aftercare is half the result",
    slug: "aftercare-is-half-the-result",
    excerpt:
      "The forty-eight hours after treatment determine more of your outcome than most patients realise. A practical guide.",
    content: `<p>Patients research the treatment exhaustively and the aftercare barely at all. That is the wrong way round, because the immediate post-treatment window is where avoidable complications happen and where a good result is quietly protected or lost.</p>
<h2>The first four hours after injectables</h2>
<p>Stay upright. Do not massage, press or lie face-down on the treated area. Toxin diffuses locally for the first few hours, and pressure can move it somewhere you did not intend — a lid ptosis from a rubbed brow takes weeks to settle and cannot be reversed.</p>
<h2>The first forty-eight hours</h2>
<ul>
<li><strong>No heat:</strong> sauna, steam, hot yoga and strenuous exercise all increase bruising and swelling</li>
<li><strong>No alcohol:</strong> vasodilation makes bruising markedly worse</li>
<li><strong>Sleep on your back</strong> after filler, for two nights</li>
<li><strong>No make-up</strong> for twelve hours after any needling procedure</li>
</ul>
<h2>After resurfacing and peels</h2>
<p>Barrier support and absolute photoprotection, in that order. A bland ceramide cream four times daily, SPF 50 reapplied, and a hat. Do not pick flaking skin — the single most reliable way to create a post-inflammatory mark that outlasts the treatment benefit by months.</p>
<h2>When to call us</h2>
<p>Immediately, and without hesitation, for: blanching or mottling of the skin, pain that is increasing rather than settling, visual disturbance, or spreading redness with heat. Every patient leaves with a direct clinical number for twenty-eight days. Complications are rare; the outcome of a complication depends almost entirely on how quickly it is recognised.</p>`,
    coverImage: "/media/journal-08.svg",
    category: "At the Maison",
    tags: ["aftercare", "safety", "recovery"],
    authorName: "Sofia Almeida",
    publishedDaysAgo: 118,
    readingMinutes: 4,
    seoTitle: "Aftercare guide for aesthetic treatments",
    seoDescription:
      "A practical aftercare guide covering the first 48 hours after injectables, needling, peels and laser — plus the warning signs that need a call.",
  },
];

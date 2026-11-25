// Everything on the site comes from this file: practice details, approach,
// specialties, fees and insurance, and the FAQ. Edit it and rebuild.

export const site = {
  name: "Whitfield Counseling",
  person: "Clara Whitfield, LCSW",
  tagline: "Therapy for adults and couples in Brookhaven and online",
  description:
    "Clara Whitfield, LCSW, offers therapy for anxiety, life transitions, grief and relationships, in person in Brookhaven and by secure video across the state.",
  // Where people book a free 15-minute consultation (SimplePractice, TherapyNotes, Calendly...).
  bookingUrl: "https://example.com/consultation",
  phone: "(555) 012-7734",
  email: "clara@whitfieldcounseling.example",
  address: { street: "310 Orchard Street, Suite 4", city: "Brookhaven", region: "VT", postal: "05601" },
  license: "Licensed Clinical Social Worker, Vermont license 000.0000000 (placeholder)",
  hours: "Monday to Thursday, 9am to 6pm. Telehealth on Fridays.",
};

export const crisis =
  "If you're in crisis or thinking about harming yourself, call or text 988 (Suicide and Crisis Lifeline) or call 911. This practice can't respond to emergencies.";

export const home = {
  title: "A steady place to talk things through",
  text: "I'm Clara, a therapist who works with adults and couples who feel stuck, stretched thin or in the middle of a change. Sessions are in person in Brookhaven or by secure video.",
  intro: [
    "Therapy with me is a conversation, not a lecture. We'll go at a pace that suits you, look at what's keeping things stuck, and practice small changes between sessions.",
    "Most people come for six months to a year. Some come for a few sessions around one decision. Both are fine.",
  ],
  facts: [
    { label: "Session", value: "50 minutes" },
    { label: "Where", value: "Brookhaven or video" },
    { label: "First step", value: "Free 15-minute call" },
  ],
};

export const approach = {
  intro:
    "I draw on a few well-studied approaches and use what fits you. You don't need to know the names; here's what each one looks like in the room.",
  methods: [
    { name: "Cognitive behavioral therapy (CBT)", text: "Noticing the thoughts that drive anxious or low moods, testing them against what's actually happening, and trying new responses." },
    { name: "Acceptance and commitment therapy (ACT)", text: "Making room for difficult feelings instead of fighting them, and moving toward what matters to you anyway." },
    { name: "Emotionally focused therapy (EFT)", text: "For couples: understanding the pattern you get caught in during arguments, and finding the needs underneath it." },
    { name: "Grief-informed work", text: "Space to grieve at your own pace, without a timetable or stages to get through." },
  ],
  sessions: [
    "The first session is mostly listening: what brings you here, what you've tried and what you'd like to be different.",
    "After that we agree on a few goals and check in on them every couple of months.",
    "Between sessions there may be something small to try. There's no homework you can fail.",
  ],
};

export const specialties = [
  { name: "Anxiety and worry", text: "Racing thoughts, trouble sleeping, dread before work or social plans, panic that comes out of nowhere." },
  { name: "Life transitions", text: "New parenthood, a move, a divorce, retirement, coming out, or a career that no longer fits." },
  { name: "Grief and loss", text: "The death of someone close, a pregnancy loss, or losses that are harder to name." },
  { name: "Couples", text: "Communication that keeps breaking down, rebuilding trust, or deciding together what comes next." },
  { name: "Burnout", text: "For caregivers, healthcare workers and anyone who's been running on empty for too long." },
  { name: "Self-esteem", text: "A harsh inner critic, people-pleasing, or feeling like an impostor." },
];

export const notAFit = [
  "Active crisis or a need for 24-hour support",
  "Eating disorders that need medical monitoring",
  "Court-ordered evaluations or custody assessments",
];

export const fees = {
  sessions: [
    { name: "Individual session", length: "50 minutes", price: "$160" },
    { name: "Couples session", length: "75 minutes", price: "$210" },
    { name: "Consultation call", length: "15 minutes", price: "Free" },
  ],
  sliding: "I keep four weekly spots at a reduced fee, from $70 to $130, for people whose income makes the full fee hard. Ask about it on your consultation call; there's no paperwork to prove anything.",
  insuranceIntro:
    "I'm in network with a few plans and out of network with the rest. With out-of-network benefits, you pay me at the session and I give you a monthly superbill to send to your insurer for reimbursement.",
  // Sample list for this template. Replace with the plans you're really in network with.
  inNetwork: ["Blue Cross Blue Shield of Vermont", "Cigna", "MVP Health Care"],
  inNetworkNote: "Sample list for this template.",
  payment: ["Card, HSA or FSA, charged after each session", "Cancel or move a session up to 24 hours ahead at no cost"],
  gfe: "Under the No Surprises Act, if you aren't using insurance you have the right to a Good Faith Estimate of what your care will cost. Ask for one before your first session, or see cms.gov/nosurprises.",
};

export const faq = [
  { q: "How do I know if you're the right therapist for me?", a: "The free 15-minute call is for exactly that. You can ask anything, and if I'm not the right fit I'll suggest people who might be." },
  { q: "Do you offer video sessions?", a: "Yes, through a secure, HIPAA-compliant video platform. I can see anyone who is physically in Vermont during the session." },
  { q: "How often will we meet?", a: "Usually weekly to start, then every other week once things feel steadier. We'll decide together." },
  { q: "Is what I say confidential?", a: "Yes, with a few legal exceptions, such as a risk of serious harm to you or someone else. I'll go over these at the start so there are no surprises." },
  { q: "Can couples come together and separately?", a: "Couples work happens together. Occasionally I'll meet each partner once alone early on, and I'll explain why before we do." },
  { q: "What if I need to cancel?", a: "Cancel or move a session up to 24 hours ahead at no cost. Later cancellations are charged the full fee, except for illness or emergencies." },
  { q: "Do you prescribe medication?", a: "No. Social workers don't prescribe, but I work alongside primary care doctors and psychiatrists when medication might help." },
];

export const firstSession = {
  steps: [
    { title: "Book a free call", text: "Fifteen minutes by phone or video, to see whether working together makes sense." },
    { title: "Paperwork online", text: "If we go ahead, you'll get a secure link to an intake form and the practice policies." },
    { title: "First session", text: "We start where you are. You don't need to prepare anything." },
  ],
  privacy:
    "Please don't include personal health details in the form below. A name, a way to reach you and a time that suits you are enough; we'll talk about the rest privately.",
};

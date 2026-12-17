// Everything on the site comes from this file: practice details, approach,
// specialties, fees, and the FAQ. Edit it and rebuild.

export const site = {
  name: "Fern Ashby Counselling",
  person: "Fern Ashby, MBACP (Accred)",
  tagline: "Counselling for adults and couples in Bristol and online",
  description:
    "Fern Ashby, an accredited BACP counsellor, offers therapy for anxiety, life changes, grief and relationships, in person in Redland, Bristol, and by secure video anywhere in the UK.",
  // Where people book a free 15-minute consultation (WriteUpp, Cliniko, Calendly...).
  bookingUrl: "https://example.com/consultation",
  phone: "0117 496 0734",
  email: "fern@fernashby.example",
  address: { street: "Room 3, 22 Chandos Road", city: "Bristol", postal: "BS6 6PF" },
  license: "Accredited registered member of the British Association for Counselling and Psychotherapy, membership number 000000 (placeholder)",
  hours: "Monday to Thursday, 9am to 7pm. Video sessions on Fridays.",
};

export const crisis =
  "If you're in crisis or thinking about harming yourself, call 999 or go to A&E. You can call Samaritans free on 116 123 at any time, or NHS 111 and choose the mental health option. This practice can't respond to emergencies.";

export const home = {
  title: "A steady place to talk things through",
  text: "I'm Fern, a counsellor who works with adults and couples who feel stuck, stretched thin or in the middle of a change. Sessions are in person in Redland, Bristol, or by secure video.",
  intro: [
    "Therapy with me is a conversation, not a lecture. We'll go at a pace that suits you, look at what's keeping things stuck, and practise small changes between sessions.",
    "Most people come for six months to a year. Some come for a few sessions around one decision. Both are fine.",
  ],
  facts: [
    { label: "Session", value: "50 minutes" },
    { label: "Where", value: "Bristol or video" },
    { label: "First step", value: "Free 15-minute call" },
  ],
};

export const approach = {
  intro:
    "I draw on a few well-studied approaches and use what fits you. You don't need to know the names; here's what each one looks like in the room.",
  methods: [
    { name: "Cognitive behavioural therapy (CBT)", text: "Noticing the thoughts that drive anxious or low moods, testing them against what's actually happening, and trying new responses." },
    { name: "Acceptance and commitment therapy (ACT)", text: "Making room for difficult feelings instead of fighting them, and moving towards what matters to you anyway." },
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
  { name: "Life transitions", text: "Becoming a parent, a move, a divorce, retirement, coming out, or a career that no longer fits." },
  { name: "Grief and loss", text: "The death of someone close, a pregnancy loss, or losses that are harder to name." },
  { name: "Couples", text: "Communication that keeps breaking down, rebuilding trust, or deciding together what comes next." },
  { name: "Burnout", text: "For carers, NHS and care staff, and anyone who's been running on empty for too long." },
  { name: "Self-esteem", text: "A harsh inner critic, people-pleasing, or feeling like an impostor." },
];

export const notAFit = [
  "Active crisis or a need for 24-hour support",
  "Eating disorders that need medical monitoring",
  "Court reports or assessments for family proceedings",
];

export const fees = {
  sessions: [
    { name: "Individual session", length: "50 minutes", price: "£65" },
    { name: "Couples session", length: "75 minutes", price: "£90" },
    { name: "Consultation call", length: "15 minutes", price: "Free" },
  ],
  sliding: "I keep four weekly spaces at a reduced fee, from £35 to £50, for people on a low income, students and people who are between jobs. Ask about it on your consultation call; there's no paperwork to prove anything.",
  insuranceIntro:
    "Most people pay for themselves. If you have private health insurance or an employee assistance programme, check with them first: some cover counselling with an accredited BACP member, and I'll send whatever invoices or reports they need.",
  // Sample list for this template. Replace with the insurers you're really registered with.
  inNetwork: ["AXA Health", "Aviva", "WPA"],
  inNetworkNote: "Sample list for this template.",
  payment: ["Card or bank transfer, paid after each session", "Cancel or move a session up to 48 hours ahead at no cost", "Counselling isn't subject to VAT, so there's nothing to add"],
  nhs: "Free talking therapy is also available on the NHS. In England you can refer yourself to NHS Talking Therapies without seeing your GP, though there may be a wait. I'm happy to talk through which route suits you on the free call.",
};

export const faq = [
  { q: "How do I know if you're the right therapist for me?", a: "The free 15-minute call is for exactly that. You can ask anything, and if I'm not the right fit I'll suggest people who might be." },
  { q: "Do you offer video sessions?", a: "Yes, through a secure, encrypted video platform. I can see anyone who is in the UK at the time of the session." },
  { q: "How often will we meet?", a: "Usually weekly to start, then fortnightly once things feel steadier. We'll decide together." },
  { q: "Is what I say confidential?", a: "Yes, with a few legal exceptions, such as a risk of serious harm to you or someone else. I'll go over these at the start so there are no surprises." },
  { q: "Can couples come together and separately?", a: "Couples work happens together. Occasionally I'll meet each partner once alone early on, and I'll explain why before we do." },
  { q: "What if I need to cancel?", a: "Cancel or move a session up to 48 hours ahead at no cost. Later cancellations are charged the full fee, except for illness or emergencies." },
  { q: "Do you prescribe medication?", a: "No. Counsellors don't prescribe, but with your agreement I can write to your GP when medication might help." },
];

export const firstSession = {
  steps: [
    { title: "Book a free call", text: "Fifteen minutes by phone or video, to see whether working together makes sense." },
    { title: "Paperwork online", text: "If we go ahead, you'll get a secure link to a short assessment form and a counselling agreement." },
    { title: "First session", text: "We start where you are. You don't need to prepare anything." },
  ],
  privacy:
    "Please don't include personal health details in the form below. A name, a way to reach you and a time that suits you are enough; we'll talk about the rest privately.",
};

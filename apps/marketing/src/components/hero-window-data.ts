// The workspace in the homepage's product window: the same Demo Company as
// the screenshots, so the picture and the product agree.

export type Face = "visor" | "dots" | "cross" | "grill" | "agent";
export type Person = { name: string; color: string; face: Face; admin?: boolean };

export const AGENT_COLOR = "#B04A22";

export type PersonKey = "maya" | "ama" | "hannah" | "ravi" | "jordan" | "agent";

export const people: Record<PersonKey, Person> = {
  maya: { name: "Maya Lindqvist", color: "#2F8FE0", face: "visor" },
  ama: { name: "Ama Mensah", color: "#E5533F", face: "dots" },
  hannah: { name: "Hannah Brooks", color: "#8B6AD9", face: "visor" },
  ravi: { name: "Ravi Menon", color: "#E9A23B", face: "cross" },
  jordan: { name: "Jordan Lee", color: "#D9B23C", face: "grill", admin: true },
  agent: { name: "Sabha Agent", color: AGENT_COLOR, face: "agent" },
};

export type Message = {
  by: PersonKey;
  time: string;
  text: string;
  mention?: boolean;
  sources?: string[];
  thread?: string;
};

export type Item = Message | { day: string };

// Wiki pages the agent's answers link to, in the order the wiki lists them.
// "support" is the page the agent drafts in the open thread; its text lives in
// that thread's card.
export type Page = { title: string; body: string[]; by: string };

export const pages: Record<string, Page> = {
  support: { title: "Customer support resources", body: [], by: "" },
  eos: {
    title: "Everyone on support",
    body: [
      "Once a quarter, everyone outside Support spends a day on the queue. It keeps the whole company close to what customers ask.",
      "Pick a free day in the rotation and tell Ravi. He confirms swaps.",
    ],
    by: "Ravi edited this · 2 Dec",
  },
  refunds: {
    title: "Refunds",
    body: ["A full refund within 30 days, no forms. After that, prorated credit for the rest of the term."],
    by: "Ama edited this · 8 Oct",
  },
  runbook: {
    title: "Ops runbook",
    body: ["Maintenance window: Sundays, 02:00 to 04:00 UTC.", "Post in #ops an hour before you start, and again when you're done."],
    by: "Ravi edited this · 21 Nov",
  },
  pricing: {
    title: "Pricing decisions",
    body: ["No per-seat bill. Plans stay flat per workspace.", "Decided in #product on 14 Nov."],
    by: "Maya edited this · 14 Nov",
  },
  sso: {
    title: "SSO rollout",
    body: [
      "SAML single sign-on for Okta, Google and Microsoft. In beta since 2 December; everyone gets it on 15 January.",
      "Any customer can join the beta now. Ask Hannah in #product and she turns it on the same day.",
    ],
    by: "Hannah edited this · 9 Dec",
  },
  parental: {
    title: "Parental leave",
    body: [
      "Sixteen weeks at full pay for any new parent, by birth or adoption, and you can split it across the first year.",
      "Tell your lead first, then Maya in People, at least eight weeks before.",
    ],
    by: "Maya edited this · 3 Sep",
  },
  sick: {
    title: "Sick days",
    body: ["Sick days cover your mental health too. Under three days needs no note, and you don't have to say why."],
    by: "Maya edited this · 3 Sep",
  },
  pay: {
    title: "Pay reviews",
    body: [
      "Everyone's pay is reviewed each April against the published bands.",
      "You can ask for a review any time. Your lead takes it to Maya and you hear back within two weeks.",
    ],
    by: "Maya edited this · 12 Oct",
  },
  concern: {
    title: "Raising a concern",
    body: [
      "Talk to Maya in People, in confidence, or to any lead you trust. Nothing goes further without your say.",
      "If it involves Maya, write to the board at concerns@democompany.example.",
    ],
    by: "Maya edited this · 3 Sep",
  },
  home: {
    title: "Working from home",
    body: ["Up to $500 once for a desk, chair or screen. Keep the receipt and add it in Expenses."],
    by: "Ama edited this · 30 Oct",
  },
};

export const threads: Record<string, { channel: string; last: string; replies: Message[] }> = {
  eos: {
    channel: "Support",
    last: "1d ago",
    replies: [
      { by: "agent", time: "22:35", text: "Once a quarter. Everyone outside Support takes one day on the queue, and Ravi keeps the rotation.", sources: ["eos"] },
      { by: "ama", time: "09:10", text: "Thanks, booked mine for January." },
    ],
  },
  pick: {
    channel: "Support",
    last: "4m ago",
    replies: [
      { by: "agent", time: "13:54", text: "Once a quarter. To pick yours, take a free day in the rotation and tell Ravi; he confirms swaps.", sources: ["eos"] },
    ],
  },
  status: {
    channel: "Support",
    last: "just now",
    replies: [
      { by: "agent", time: "13:57", text: "On it. Ravi, do customers choose email or SMS there too?" },
      { by: "ravi", time: "13:59", text: "Both, from the Subscribe button. Not sure about SMS limits." },
      { by: "agent", time: "14:00", text: "I've drafted the page from what you both said. I left the SMS limits out rather than guess." },
    ],
  },
  window: {
    channel: "Ops",
    last: "2h ago",
    replies: [{ by: "agent", time: "12:31", text: "Sunday, 02:00 to 04:00 UTC. The runbook says to post here an hour before.", sources: ["runbook"] }],
  },
  seats: {
    channel: "Product",
    last: "3h ago",
    replies: [{ by: "agent", time: "09:40", text: "No per-seat bill. Plans stay flat per workspace; you decided that here on 14 Nov.", sources: ["pricing"] }],
  },
  leave: {
    channel: "Sabha Agent",
    last: "1d ago",
    replies: [
      { by: "agent", time: "18:20", text: "Congratulations! Sixteen weeks at full pay, and you can split it across the first year. Tell your lead first, then Maya, at least eight weeks before.", sources: ["parental"] },
    ],
  },
  sick: {
    channel: "Sabha Agent",
    last: "just now",
    replies: [
      { by: "agent", time: "08:05", text: "Yes. Sick days cover your mental health too. Under three days needs no note, and you don't have to say why.", sources: ["sick"] },
    ],
  },
};

export const channels: { id: string; name: string; topic: string; items: Item[] }[] = [
  {
    id: "support",
    name: "Support",
    topic: "Customer questions, bug reports, and Everyone on Support days",
    items: [
      { day: "25 November 2026" },
      { by: "maya", time: "21:45", text: "Say yes for anyone over 25 seats, and loop Lucía in for the paperwork." },
      { by: "ama", time: "22:35", text: "Sabha Agent, how often does each of us take an Everyone on Support day?", thread: "eos" },
      { day: "27 November 2026" },
      { by: "hannah", time: "10:53", text: "Heads up, two reports this morning of slow search on very large accounts. Ravi, could that be the database move?" },
      { by: "ravi", time: "11:53", text: "Probably. Looking now, I'll post in Ops." },
      { by: "jordan", time: "13:54", mention: true, text: "how often does each of us take an Everyone on Support day, and how do I pick mine?", thread: "pick" },
      { by: "jordan", time: "13:57", mention: true, text: "Ravi confirmed our status page is status.democompany.example and customers can subscribe to it. Can you add that to the handbook's support page?", thread: "status" },
    ],
  },
  {
    id: "sales",
    name: "Sales",
    topic: "Deals, customers and renewals",
    items: [
      { day: "27 November 2026" },
      { by: "ama", time: "13:40", text: "Acme's security review passed. Their last question is SSO." },
    ],
  },
  {
    id: "general",
    name: "General",
    topic: "Company-wide news",
    items: [
      { day: "27 November 2026" },
      { by: "ama", time: "08:55", text: "Welcome Lucía! She joins Support on Monday." },
      { by: "hannah", time: "09:02", text: "Welcome! Lunch is on the terrace today." },
    ],
  },
  {
    id: "ops",
    name: "Ops",
    topic: "Deploys, databases and on-call",
    items: [
      { day: "27 November 2026" },
      { by: "ravi", time: "12:20", text: "Search is back under 200 ms. The slow queries came from the old replica; the database move finished at 11:40." },
      { by: "hannah", time: "12:31", mention: true, text: "when is the next maintenance window?", thread: "window" },
    ],
  },
  {
    id: "product",
    name: "Product",
    topic: "Roadmap and decisions",
    items: [
      { day: "27 November 2026" },
      { by: "maya", time: "09:12", text: "Roadmap review moves to Thursday so Lucía can join." },
      { by: "jordan", time: "09:40", mention: true, text: "what did we decide about per-seat pricing?", thread: "seats" },
    ],
  },
  {
    id: "random",
    name: "Random",
    topic: "Everything else",
    items: [
      { day: "27 November 2026" },
      { by: "ravi", time: "16:10", text: "Who left a sourdough starter in the office fridge?" },
      { by: "maya", time: "16:12", text: "Guilty. It has a name now." },
    ],
  },
];

// Your direct messages. The agent's comes first: there it answers whatever you
// write, no mention needed, each answer in a thread under the question. It
// only reads in a DM, so nothing said there reaches the wiki.
export const directs: { id: string; with: PersonKey; topic: string; items: Item[] }[] = [
  {
    id: "dm-agent",
    with: "agent",
    topic: "Just you and the agent. Nothing here goes into the wiki.",
    items: [
      { day: "26 November 2026" },
      { by: "jordan", time: "18:19", text: "We're expecting a baby in May, not telling anyone yet. How much parental leave do I get, and who do I tell first?", thread: "leave" },
      { day: "27 November 2026" },
      { by: "jordan", time: "08:04", text: "Is it OK to take a sick day if I'm just not coping this week?", thread: "sick" },
    ],
  },
  {
    id: "dm-ravi",
    with: "ravi",
    topic: "Just you and Ravi",
    items: [
      { day: "27 November 2026" },
      { by: "ravi", time: "11:58", text: "Saw the search reports. Pair on the replica after lunch?" },
      { by: "jordan", time: "12:02", text: "Yes please, 2pm?" },
      { by: "ravi", time: "12:03", text: "👍" },
    ],
  },
  {
    id: "dm-hannah",
    with: "hannah",
    topic: "Just you and Hannah",
    items: [
      { day: "26 November 2026" },
      { by: "hannah", time: "17:30", text: "Thanks for covering my Support day last week!" },
      { by: "jordan", time: "17:41", text: "Any time. The queue was quiet." },
    ],
  },
];

export const parentOf = (threadId: string) =>
  [...channels, ...directs].flatMap(({ items }) => items).find((item): item is Message => "by" in item && item.thread === threadId)!;

export const repliersOf = (threadId: string) =>
  [...new Set(threads[threadId].replies.map(({ by }) => by))].slice(0, 3);


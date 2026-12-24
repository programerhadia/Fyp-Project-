
export const FEATURES = [
  { icon: "sparkles", title: "Natural-language requests", text: "Write in your own words. No forms or category menus." },
  { icon: "file", title: "AI classification", text: "Category, key details, summary and confidence score." },
  { icon: "flow", title: "Rule-based routing", text: "Requests go to the right authority by your hierarchy." },
  { icon: "log", title: "Audit trail", text: "Every action is recorded in an append-only history." },
];

export const STEPS = [
  { title: "Write", text: "Describe your request" },
  { title: "AI reviews", text: "Classifies and summarises" },
  { title: "Rules route", text: "To the right authority" },
  { title: "Human decides", text: "Approve, return or reject" },
];

export const FAQS = [
  {
    q: "How long does request approval take?",
    a: "It depends on the request type and the authorities involved. Most requests are reviewed within 1 to 3 working days. Requests that wait too long are marked Overdue so authorities can act on them.",
  },
  {
    q: "Who can submit a request?",
    a: "Any registered student of the Computer Science department. Staff and authorities use the same system to review and approve requests.",
  },
  {
    q: "How does AI classification work?",
    a: "You write your request in your own words. The AI suggests a category, picks out the key details, writes a short summary and gives a confidence score. You confirm it before submitting, and low-confidence results need manual verification.",
  },
  {
    q: "Can I track the status of a request in real time?",
    a: "Yes. Every request shows its status (Pending, In review, Approved, Returned or Rejected) and a timeline of each step. You also get a notification whenever something changes.",
  },
  {
    q: "What happens if a request is rejected?",
    a: "You receive a notification with the authority's comment. A returned request can be corrected and resubmitted. A rejected request is closed and you can submit a new one.",
  },
];

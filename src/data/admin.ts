
import type { AuditEntry, NotificationItem, RegistrationItem, Role } from "../types";

export const NOTIFICATIONS: NotificationItem[] = [
  { id: 1, text: "#1042 routed to HOD for review", time: "2 min ago", unread: true },
  { id: 2, text: "#1031 approved by IT Support Officer", time: "1 hour ago", unread: true },
  { id: 3, text: "#1027 returned for correction", time: "Yesterday", unread: false },
  { id: 4, text: "Your account was verified by University Administrator", time: "2 days ago", unread: false },
];

export const REGISTRATIONS: RegistrationItem[] = [
  { id: 1, name: "Mariam Ahmed", uid: "23211101077", role: "Student" },
  { id: 2, name: "Dr. Ayesha", uid: "STAFF-021", role: "HOD" },
  { id: 3, name: "Hina Raza", uid: "23211101090", role: "Student" },
  { id: 4, name: "Mr. Imran", uid: "STAFF-034", role: "IT Support Officer" },
];

export const USERS: { name: string; role: Role }[] = [
  { name: "Sana Ali", role: "Student" },
  { name: "Dr. Ayesha", role: "HOD" },
  { name: "Ms. Nida", role: "University Administrator" },
  { name: "Dr. Sadia", role: "Vice Principal" },
  { name: "Dr. Nasreen", role: "Principal" },
  { name: "Mr. Bilal", role: "IT Support Officer" },
];

export const ROLE_PERMISSIONS: { role: Role; text: string }[] = [
  { role: "Student", text: "Submit and track own requests" },
  { role: "HOD", text: "Review requests of the department" },
  { role: "University Administrator", text: "Approve, manage users and workflows" },
  { role: "Vice Principal", text: "Final approvals, view all requests" },
  { role: "Principal", text: "Final approvals, view all requests" },
  { role: "IT Support Officer", text: "Resolve assigned IT tickets" },
];

export const AUDIT_LOGS: AuditEntry[] = [
  { time: "Today 11:30", user: "System", action: "#1031 assigned to IT Support Officer" },
  { time: "Today 10:05", user: "Ms. Nida", action: "Approved registration STAFF-021" },
  { time: "Today 09:12", user: "System", action: "#1042 routed to HOD" },
  { time: "Today 09:10", user: "System", action: "AI classified #1042 as Leave" },
  { time: "Yesterday 16:40", user: "Dr. Ayesha", action: "Returned #1027 for correction" },
  { time: "Yesterday 15:00", user: "Ms. Nida", action: "Approved #1038 (University Administrator)" },
  { time: "Yesterday 11:30", user: "Dr. Ayesha", action: "Approved #1038 (HOD)" },
  { time: "Yesterday 09:10", user: "System", action: "AI classified #1038 as Fee Concession" },
  { time: "22 Nov 12:00", user: "System", action: "AI classified #1040 as Complaint" },
  { time: "22 Nov 10:20", user: "Dr. Sadia", action: "Viewed #1045" },
  { time: "21 Nov 15:00", user: "Ms. Nida", action: "Updated Leave workflow" },
  { time: "21 Nov 09:10", user: "System", action: "AI classified #1036 as Fee Concession" },
];

export const CHARTS = {
  byCategory: { labels: ["Leave", "Fee", "Complaint", "IT"], values: [12, 7, 4, 6] },
  perMonth: { labels: ["Aug", "Sep", "Oct", "Nov"], values: [8, 14, 19, 11] },
  decisions: { labels: ["Approved", "Returned", "Rejected"], values: [18, 4, 2] },
  daysToDecide: { labels: ["Leave", "Fee", "Complaint", "IT"], values: [1.2, 2.4, 3.1, 1.8] },
  aiAccuracy: { labels: ["Leave", "Fee", "Complaint", "IT"], values: [94, 90, 86, 92] },
  processingDays: { labels: ["Aug", "Sep", "Oct", "Nov"], values: [3.1, 2.6, 2.0, 1.8] },
};

export const NOTIFICATION_PREFS = [
  { label: "New request in my queue", hint: "When a request reaches your stage", inApp: true, email: true },
  { label: "Request returned", hint: "When a request is returned for correction", inApp: true, email: true },
  { label: "Request approved", hint: "When your request gets final approval", inApp: true, email: true },
  { label: "Overdue reminder", hint: "When a request waits more than 2 days", inApp: true, email: false },
];

export const HELP_FAQS = [
  { q: "How do I submit a request?", a: "Go to New Request, describe your need in your own words, attach a document if you have one, and click Analyse with AI. Review the suggestion and confirm." },
  { q: "What does the AI do with my request?", a: "It suggests a category, picks out key details, writes a short summary and gives a confidence score. Authorities still make the final decision." },
  { q: "Who approves my request?", a: "The route depends on the category. Leave goes to HOD then Vice Principal. Fee Concession goes to HOD, University Administrator and Principal." },
  { q: "Why was my request returned?", a: "An authority needs a correction. Open the request to read their comment, edit it and resubmit." },
  { q: "How long does approval take?", a: "Most requests are reviewed in 1 to 3 working days. Late requests are marked Overdue." },
  { q: "How do I reset my password?", a: "Use Forgot Password on the sign-in page. The University Administrator approves the reset request." },
  { q: "Can I withdraw a request?", a: "Yes, while it is still Pending you can withdraw it from the request page." },
];

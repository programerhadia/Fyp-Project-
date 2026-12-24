
import type { RequestItem, Role, TimelineStep } from "../types";

const step = (label: string, date: string): TimelineStep => ({ label, date });

export const REQUESTS: RequestItem[] = [
  {
    id: "#1042", category: "Leave", summary: "3 days medical leave, 10 to 12 Oct",
    student: "Sana Ali", assignedTo: "HOD", status: "Pending", submitted: "23 Nov 2026",
    overdue: "2d", attachment: "doctor_note.pdf", confidence: 92,
    timeline: [step("Submitted by student", "23 Nov, 09:10"), step("AI classified as Leave", "23 Nov, 09:10"), step("Routed to HOD", "24 Nov, 11:30")],
  },
  {
    id: "#1038", category: "Fee Concession", summary: "Instalment request for this semester",
    student: "Sana Ali", assignedTo: "University Administrator", status: "In review", submitted: "23 Nov 2026",
    overdue: "1d", attachment: "fee_challan.pdf", confidence: 92,
    timeline: [step("Submitted by student", "23 Nov, 09:10"), step("AI classified as Fee Concession", "23 Nov, 09:10"), step("Approved by HOD", "24 Nov, 11:30"), step("Approved by University Administrator", "24 Nov, 15:00")],
  },
  {
    id: "#1031", category: "IT Support", summary: "Lab computer not connecting to Wi-Fi",
    student: "Sana Ali", assignedTo: "IT Support Officer", status: "Approved", submitted: "20 Nov 2026",
    attachment: "wifi_error.png", confidence: 92,
    timeline: [step("Submitted by student", "20 Nov, 10:00"), step("AI classified as IT Support", "20 Nov, 10:00"), step("Approved by HOD", "21 Nov, 11:30"), step("Approved by University Administrator", "21 Nov, 15:00"), step("Assigned to IT Support Officer", "22 Nov, 10:20")],
  },
  {
    id: "#1027", category: "Complaint", summary: "Library timing issue",
    student: "Sana Ali", assignedTo: "Student", status: "Returned", submitted: "20 Nov 2026",
    attachment: "library_timings.pdf", confidence: 92,
    note: "Please attach the exact library timings you are referring to and resubmit.",
    timeline: [step("Submitted by student", "20 Nov, 10:00"), step("AI classified as Complaint", "20 Nov, 10:00"), step("Returned by HOD", "21 Nov, 12:15")],
  },
  {
    id: "#1019", category: "Leave", summary: "1 day casual leave",
    student: "Sana Ali", assignedTo: "Closed", status: "Rejected", submitted: "10 Nov 2026",
    confidence: 92,
    timeline: [step("Submitted by student", "10 Nov, 09:00"), step("AI classified as Leave", "10 Nov, 09:00"), step("Rejected by HOD", "11 Nov, 10:30")],
  },
  {
    id: "#1045", category: "Leave", summary: "5 days leave for family event",
    student: "Hina Raza", assignedTo: "Vice Principal", status: "Pending", submitted: "23 Nov 2026",
    overdue: "3d", attachment: "family_letter.pdf", confidence: 90,
    timeline: [step("Submitted by student", "23 Nov, 09:10"), step("AI classified as Leave", "23 Nov, 09:10"), step("Approved by HOD", "24 Nov, 11:30"), step("Waiting for Vice Principal", "24 Nov, 11:30")],
  },
  {
    id: "#1040", category: "Complaint", summary: "Hostel mess quality",
    student: "Mariam Ahmed", assignedTo: "Vice Principal", status: "In review", submitted: "22 Nov 2026",
    attachment: "mess_photos.pdf", confidence: 88,
    timeline: [step("Submitted by student", "22 Nov, 12:00"), step("AI classified as Complaint", "22 Nov, 12:00"), step("Approved by HOD", "23 Nov, 10:00"), step("Forwarded to Vice Principal", "23 Nov, 10:05")],
  },
  {
    id: "#1036", category: "Fee Concession", summary: "Fee waiver request",
    student: "Mariam Ahmed", assignedTo: "Principal", status: "In review", submitted: "21 Nov 2026",
    attachment: "fee_challan.pdf", confidence: 91,
    timeline: [step("Submitted by student", "21 Nov, 09:10"), step("AI classified as Fee Concession", "21 Nov, 09:10"), step("Approved by HOD", "22 Nov, 11:30"), step("Approved by University Administrator", "22 Nov, 15:00"), step("Waiting for Principal", "23 Nov, 10:20")],
  },
  {
    id: "#1033", category: "Fee Concession", summary: "Scholarship fee adjustment",
    student: "Hina Raza", assignedTo: "Principal", status: "Pending", submitted: "20 Nov 2026",
    overdue: "1d", attachment: "scholarship_letter.pdf", confidence: 93,
    timeline: [step("Submitted by student", "20 Nov, 09:10"), step("AI classified as Fee Concession", "20 Nov, 09:10"), step("Approved by HOD", "21 Nov, 11:30"), step("Approved by University Administrator", "21 Nov, 15:00"), step("Waiting for Principal", "22 Nov, 10:20")],
  },
  {
    id: "#1048", category: "IT Support", summary: "Projector not working in Lab 3",
    student: "Mariam Ahmed", assignedTo: "IT Support Officer", status: "Pending", submitted: "24 Nov 2026",
    attachment: "projector.png", confidence: 94,
    timeline: [step("Submitted by student", "24 Nov, 09:10"), step("AI classified as IT Support", "24 Nov, 09:10"), step("Approved by HOD", "24 Nov, 11:30"), step("Approved by University Administrator", "24 Nov, 15:00"), step("Assigned to IT Support Officer", "25 Nov, 10:20")],
  },
  {
    id: "#0991", category: "IT Support", summary: "Printer not working in Lab 2",
    student: "Hina Raza", assignedTo: "IT Support Officer", status: "Completed", submitted: "05 Nov 2026",
    confidence: 95,
    timeline: [step("Submitted by student", "05 Nov, 09:10"), step("Approved by HOD", "05 Nov, 11:30"), step("Approved by University Administrator", "05 Nov, 15:00"), step("Completed by IT Support Officer", "06 Nov, 12:00")],
  },
];

export const findRequest = (id: string): RequestItem | undefined =>
  REQUESTS.find((r) => r.id === id);


export const studentRequests = (name: string): RequestItem[] =>
  REQUESTS.filter((r) => r.student === name);


export const queueFor = (role: Role): RequestItem[] =>
  REQUESTS.filter((r) => r.assignedTo === role && r.status !== "Completed" && r.status !== "Approved");

export const reqPath = (id: string) => `/app/request/${id.replace("#", "")}`;

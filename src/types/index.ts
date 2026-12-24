

export type Role =
  | "Student"
  | "HOD"
  | "University Administrator"
  | "Vice Principal"
  | "Principal"
  | "IT Support Officer";

export type Status =
  | "Pending"
  | "In review"
  | "Approved"
  | "Returned"
  | "Rejected"
  | "Completed";

export type Category = "Leave" | "Fee Concession" | "Complaint" | "IT Support";

export interface TimelineStep {
  label: string; 
  date: string; 
}

export interface RequestItem {
  id: string;
  category: Category;
  summary: string;
  student: string;
  assignedTo: string;
  status: Status;
  submitted: string;
  overdue?: string; 
  attachment?: string;
  note?: string; 
  confidence: number; 
  timeline: TimelineStep[];
}

export interface MenuItem {
  label: string;
  path: string;
  icon: string; 
  section?: string;
}

export interface UserInfo {
  name: string;
  role: Role;
  email: string;
  initials: string;
}

export interface NotificationItem {
  id: number;
  text: string;
  time: string;
  unread: boolean;
}

export interface RegistrationItem {
  id: number;
  name: string;
  uid: string;
  role: Role;
}

export interface AuditEntry {
  time: string;
  user: string;
  action: string;
}

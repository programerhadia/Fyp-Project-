
import type { MenuItem, Role, UserInfo } from "../types";

export const ROLES: Role[] = [
  "Student",
  "HOD",
  "University Administrator",
  "Vice Principal",
  "Principal",
  "IT Support Officer",
];

export const DEMO_USERS: Record<Role, UserInfo> = {
  Student: { name: "Sana Ali", role: "Student", email: "sana.ali@lcwu.edu.pk", initials: "SA" },
  HOD: { name: "Dr. Ayesha", role: "HOD", email: "dr.ayesha@lcwu.edu.pk", initials: "DA" },
  "University Administrator": { name: "Ms. Nida", role: "University Administrator", email: "ms.nida@lcwu.edu.pk", initials: "MN" },
  "Vice Principal": { name: "Dr. Sadia", role: "Vice Principal", email: "dr.sadia@lcwu.edu.pk", initials: "DS" },
  Principal: { name: "Dr. Nasreen", role: "Principal", email: "dr.nasreen@lcwu.edu.pk", initials: "DN" },
  "IT Support Officer": { name: "Mr. Bilal", role: "IT Support Officer", email: "mr.bilal@lcwu.edu.pk", initials: "MB" },
};


export const MENUS: Record<Role, MenuItem[]> = {
  Student: [
    { label: "Overview", path: "/app/overview", icon: "home" },
    { label: "New Request", path: "/app/new-request", icon: "plus" },
    { label: "AI Assistant", path: "/app/ai-assistant", icon: "sparkles" },
    { label: "My Requests", path: "/app/my-requests", icon: "file" },
  ],
  HOD: [
    { label: "Overview", path: "/app/overview", icon: "home" },
    { label: "Approval Queue", path: "/app/queue", icon: "inbox" },
    { label: "Department Analytics", path: "/app/analytics", icon: "chart" },
  ],
  "University Administrator": [
    { label: "Overview", path: "/app/overview", icon: "home", section: "Approvals" },
    { label: "Approval Queue", path: "/app/queue", icon: "inbox", section: "Approvals" },
    { label: "All Requests", path: "/app/all-requests", icon: "list", section: "Approvals" },
    { label: "Reports", path: "/app/reports", icon: "chart", section: "Approvals" },
    { label: "Registrations", path: "/app/registrations", icon: "users", section: "Administration" },
    { label: "Users & Roles", path: "/app/users", icon: "shield", section: "Administration" },
    { label: "Workflow Builder", path: "/app/workflows", icon: "flow", section: "Administration" },
    { label: "Audit Logs", path: "/app/audit-logs", icon: "log", section: "Administration" },
  ],
  "Vice Principal": [
    { label: "Overview", path: "/app/overview", icon: "home" },
    { label: "Final Approvals", path: "/app/final-approvals", icon: "check" },
    { label: "All Requests", path: "/app/all-requests", icon: "list" },
    { label: "Reports", path: "/app/reports", icon: "chart" },
  ],
  Principal: [
    { label: "Overview", path: "/app/overview", icon: "home" },
    { label: "Final Approvals", path: "/app/final-approvals", icon: "check" },
    { label: "All Requests", path: "/app/all-requests", icon: "list" },
    { label: "Reports", path: "/app/reports", icon: "chart" },
  ],
  "IT Support Officer": [
    { label: "Overview", path: "/app/overview", icon: "home" },
    { label: "Assigned Tickets", path: "/app/tickets", icon: "inbox" },
    { label: "Resolution History", path: "/app/history", icon: "clock" },
  ],
};

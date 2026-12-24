
import type { Category, Role } from "../types";

export const CHAINS: Record<Category, Role[]> = {
  Leave: ["HOD", "Vice Principal"],
  "Fee Concession": ["HOD", "University Administrator", "Principal"],
  Complaint: ["HOD", "University Administrator"],
  "IT Support": ["HOD", "University Administrator", "IT Support Officer"],
};


export const ROUTE_LABELS: Record<Category, string[]> = {
  Leave: ["Student", "HOD", "Vice Principal"],
  "Fee Concession": ["Student", "HOD", "University Administrator", "Principal"],
  Complaint: ["Student", "HOD", "University Administrator / Vice Principal (HOD chooses)"],
  "IT Support": ["Student", "HOD", "University Administrator", "IT Support Officer"],
};

export const CATEGORIES: Category[] = ["Leave", "Fee Concession", "Complaint", "IT Support"];

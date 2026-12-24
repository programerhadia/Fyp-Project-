// NAKLI AI: asli AI backend (FastAPI) mein hoga. Yahan sirf lafzon se andaza lagate hain.
import type { Category } from "../types";

export interface AiResult {
  category: Category;
  confidence: number; 
  summary: string;
}

const KEYWORDS: Record<Category, string[]> = {
  Leave: ["leave", "fever", "medical", "sick", "absent", "holiday", "family", "casual"],
  "Fee Concession": ["fee", "instalment", "installment", "concession", "scholarship", "waiver", "challan", "dues"],
  "IT Support": ["wifi", "wi-fi", "computer", "printer", "projector", "internet", "lab", "password", "login", "portal"],
  Complaint: ["complaint", "library", "hostel", "mess", "teacher", "timing", "problem", "issue", "unfair"],
};

export function analyse(text: string): AiResult {
  const lower = text.toLowerCase();
  let best: Category = "Complaint";
  let bestHits = 0;
  (Object.keys(KEYWORDS) as Category[]).forEach((cat) => {
    const hits = KEYWORDS[cat].filter((w) => lower.includes(w)).length;
    if (hits > bestHits) {
      best = cat;
      bestHits = hits;
    }
  });
  const confidence = bestHits >= 2 ? 92 : bestHits === 1 ? 78 : 58; 
  const clean = text.trim().replace(/\s+/g, " ");
  const summary = clean.length > 90 ? clean.slice(0, 87) + "..." : clean;
  return { category: best, confidence, summary };
}

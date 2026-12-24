
import type { RequestItem } from "../types";

interface StatCardsProps {
  rows: RequestItem[];
  labels?: [string, string, string, string];
}

export default function StatCards({ rows, labels = ["Total requests", "Pending", "Approved", "Returned"] }: StatCardsProps) {
  const values = [
    rows.length,
    rows.filter((r) => r.status === "Pending" || r.status === "In review").length,
    rows.filter((r) => r.status === "Approved" || r.status === "Completed").length,
    rows.filter((r) => r.status === "Returned").length,
  ];

  return (
    <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {labels.map((label, i) => (
        <div key={label} className="rounded-2xl border border-line bg-white p-5">
          <p className="text-[11px] uppercase tracking-widest text-muted">{label}</p>
          <p className="mt-2 font-display text-3xl font-bold">{values[i]}</p>
        </div>
      ))}
    </div>
  );
}

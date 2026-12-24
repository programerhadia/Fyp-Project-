
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import type { RequestItem } from "../types";
import { reqPath } from "../data/requests";

export default function RequestsTable({ rows }: { rows: RequestItem[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="text-[11px] uppercase tracking-widest text-muted">
            {["ID", "Category", "Summary", "Assigned to", "Status", "Action"].map((h) => (
              <th key={h} className="px-2.5 py-3 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-line">
              <td className="px-2.5 py-3">{r.id}</td>
              <td className="px-2.5 py-3">{r.category}</td>
              <td className="px-2.5 py-3">
                {r.summary}
                {r.overdue && (
                  <span className="ml-2 rounded-full border border-status-rejected-b bg-status-rejected px-2 py-px text-[11px] font-semibold text-black">
                    Overdue {r.overdue}
                  </span>
                )}
              </td>
              <td className="px-2.5 py-3">{r.assignedTo === "Student" ? "You" : r.assignedTo}</td>
              <td className="px-2.5 py-3"><StatusBadge status={r.status} /></td>
              <td className="px-2.5 py-3">
                <Link to={reqPath(r.id)} className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-medium hover:bg-brand-tint">
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


import { useState } from "react";
import { Search } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Pagination from "../components/Pagination";
import { AUDIT_LOGS } from "../data/admin";

const PAGE = 6;

export default function AuditLogs() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const q = query.trim().toLowerCase();
  const rows = AUDIT_LOGS.filter((l) => !q || l.action.toLowerCase().includes(q) || l.user.toLowerCase().includes(q));
  const visible = rows.slice((page - 1) * PAGE, page * PAGE);

  return (
    <>
      <PageHeader title="Audit Logs" subtitle="Append-only activity history." />
      <Card title="Activity">
        <div className="mb-3 flex max-w-xs items-center gap-2 rounded-xl border border-line bg-white px-3 py-2">
          <Search size={15} className="text-muted" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Search by user or action..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="text-[11px] uppercase tracking-widest text-muted">
                {["Time", "User", "Action"].map((h) => <th key={h} className="px-2.5 py-3 font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {visible.map((l, i) => (
                <tr key={i} className="border-t border-line">
                  <td className="px-2.5 py-3">{l.time}</td>
                  <td className="px-2.5 py-3">{l.user}</td>
                  <td className="px-2.5 py-3">{l.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={page} pageSize={PAGE} total={rows.length} onChange={setPage} />
      </Card>
    </>
  );
}

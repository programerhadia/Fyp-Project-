
import { useState } from "react";
import type { ReactNode } from "react";
import { FileText, Search } from "lucide-react";
import Card from "./Card";
import RequestsTable from "./RequestsTable";
import Pagination from "./Pagination";
import type { RequestItem, Status } from "../types";
import { CATEGORIES } from "../data/workflows";

const STATUSES: Status[] = ["Pending", "In review", "Approved", "Returned", "Rejected", "Completed"];
const select = "rounded-xl border border-line bg-white px-3 py-2 text-sm outline-none";

interface RequestListCardProps {
  title: string;
  rows: RequestItem[];
  action?: ReactNode;
  emptyText?: string;
  pageSize?: number;
}

export default function RequestListCard({ title, rows, action, emptyText = "No requests found.", pageSize = 5 }: RequestListCardProps) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);

  const q = query.trim().toLowerCase();
  const filtered = rows.filter(
    (r) =>
      (!q || r.id.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q)) &&
      (!status || r.status === status) &&
      (!category || r.category === category),
  );
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <Card title={title} action={action}>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="flex min-w-[220px] items-center gap-2 rounded-xl border border-line bg-white px-3 py-2">
          <Search size={15} className="text-muted" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Search by ID or summary..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </div>
        <select className={select} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All status</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select className={select} value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="py-14 text-center">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-brand-tint text-brand-brown">
            <FileText size={28} />
          </div>
          <p className="font-display text-xl font-semibold">{rows.length === 0 ? "No requests yet" : "Nothing matches"}</p>
          <p className="text-sm text-muted">{emptyText}</p>
        </div>
      ) : (
        <>
          <RequestsTable rows={visible} />
          <Pagination page={page} pageSize={pageSize} total={filtered.length} onChange={setPage} />
        </>
      )}
    </Card>
  );
}

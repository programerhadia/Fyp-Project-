
interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, pageSize, total, onChange }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const box = "flex h-8 min-w-8 items-center justify-center rounded-lg border border-line bg-white px-2 text-sm disabled:opacity-40";

  return (
    <div className="mt-4 flex items-center justify-between text-sm text-muted">
      <span>Showing {from}–{to} of {total}</span>
      <div className="flex items-center gap-1.5">
        <button className={box} disabled={page === 1} onClick={() => onChange(page - 1)}>‹</button>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`${box} ${n === page ? "border-brand-brown bg-[#94525A] text-white" : ""}`}
          >
            {n}
          </button>
        ))}
        <button className={box} disabled={page === pages} onClick={() => onChange(page + 1)}>›</button>
      </div>
    </div>
  );
}

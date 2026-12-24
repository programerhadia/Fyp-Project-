
import { useState } from "react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import { NOTIFICATIONS } from "../data/admin";

export default function Notifications() {
  const [tab, setTab] = useState<"all" | "unread">("all");
  const [items, setItems] = useState(NOTIFICATIONS);

  const list = tab === "all" ? items : items.filter((n) => n.unread);
  const read = (id: number) => setItems((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));

  return (
    <>
      <PageHeader title="Notifications" subtitle="In-app activity and workflow updates." />
      <div className="mb-4 flex gap-2">
        {(["all", "unread"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${tab === t ? "border-brand-brown bg-[#94525A] text-white" : "border-line bg-white"}`}
          >
            {t === "all" ? "All" : "Unread"}
          </button>
        ))}
        <button onClick={() => setItems((p) => p.map((n) => ({ ...n, unread: false })))} className="ml-auto text-sm font-semibold text-[#8A3F55]">
          Mark all as read
        </button>
      </div>
      <Card>
        {list.length === 0 && <p className="py-8 text-center text-sm text-muted">You are all caught up.</p>}
        <div className="space-y-2.5">
          {list.map((n) => (
            <button
              key={n.id}
              onClick={() => read(n.id)}
              className={`flex w-full items-start gap-3 rounded-xl px-4 py-3 text-left text-sm ${n.unread ? "bg-brand-tint" : "bg-white"} border border-line`}
            >
              <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.unread ? "bg-[#94525A]" : "bg-line"}`} />
              <span>
                {n.text}
                <span className="block text-xs text-muted">{n.time}</span>
              </span>
            </button>
          ))}
        </div>
      </Card>
    </>
  );
}

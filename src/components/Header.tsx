
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, HelpCircle, LogOut, Search, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { NOTIFICATIONS } from "../data/admin";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState<"bell" | "avatar" | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  if (!user) return null;

  const go = (path: string) => {
    setOpen(null);
    navigate(path);
  };

  const itemClass = "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-brand-tint";

  return (
    <header className="flex items-center justify-between gap-4 px-8 pt-4">
      <div className="flex w-full max-w-md items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2">
        <Search size={16} className="text-muted" />
        <input
          type="text"
          placeholder="Search requests by ID or keyword..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
        />
        <kbd className="whitespace-nowrap rounded border border-line px-1.5 text-[11px] text-muted">Ctrl K</kbd>
      </div>

      <div ref={box} className="relative flex items-center gap-3">
        <button
          onClick={() => setOpen(open === "bell" ? null : "bell")}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <button onClick={() => setOpen(open === "avatar" ? null : "avatar")} className="flex items-center gap-2.5 text-left">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#94525A] text-xs font-semibold text-white">
            {user.initials}
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-muted">{user.role}</p>
          </div>
        </button>

        {open === "bell" && (
          <div className="absolute right-0 top-12 z-30 w-[360px] overflow-hidden rounded-2xl border border-line bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <b className="text-sm">Notifications</b>
              <button className="text-xs font-semibold text-[#8A3F55]" onClick={() => go("/app/notifications")}>Mark all as read</button>
            </div>
            {NOTIFICATIONS.slice(0, 3).map((n) => (
              <div key={n.id} className="flex gap-3 border-b border-line px-4 py-3 text-sm">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.unread ? "bg-[#94525A]" : "bg-line"}`} />
                <div>
                  <p>{n.text}</p>
                  <p className="text-xs text-muted">{n.time}</p>
                </div>
              </div>
            ))}
            <button className="w-full py-3 text-center text-sm font-semibold text-[#8A3F55]" onClick={() => go("/app/notifications")}>
              View all notifications
            </button>
          </div>
        )}

        {open === "avatar" && (
          <div className="absolute right-0 top-12 z-30 w-64 overflow-hidden rounded-2xl border border-line bg-white shadow-xl">
            <div className="border-b border-line px-4 py-3">
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-muted">{user.role} · {user.email}</p>
            </div>
            <button className={itemClass} onClick={() => go("/app/profile")}><User size={16} /> Profile</button>
            <button className={itemClass} onClick={() => go("/app/help")}><HelpCircle size={16} /> Help</button>
            <button
              className={`${itemClass} border-t border-line text-status-rejected-b`}
              onClick={() => { logout(); navigate("/login"); }}
            >
              <LogOut size={16} /> Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

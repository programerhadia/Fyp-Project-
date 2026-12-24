
import { NavLink, useNavigate } from "react-router-dom";
import {
  BarChart3, Check, Clock, FileText, Home, Inbox, List, LogOut,
  Plus, ScrollText, Settings, ShieldCheck, Users, Workflow,
} from "lucide-react";
import type { ReactNode } from "react";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import { MENUS } from "../data/roles";

const ICONS: Record<string, ReactNode> = {
  home: <Home size={18} />,
  plus: <Plus size={18} />,
  file: <FileText size={18} />,
  inbox: <Inbox size={18} />,
  chart: <BarChart3 size={18} />,
  list: <List size={18} />,
  users: <Users size={18} />,
  shield: <ShieldCheck size={18} />,
  flow: <Workflow size={18} />,
  log: <ScrollText size={18} />,
  check: <Check size={18} />,
  clock: <Clock size={18} />,
};

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
    isActive ? "bg-brand-soft font-semibold text-brand-charcoal" : "text-[#CDBFBA] hover:bg-white/10"
  }`;

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  const items = MENUS[user.role].filter((item) => item.path !== "/app/ai-assistant");

  const signOut = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sticky top-0 flex h-screen w-[248px] shrink-0 flex-col bg-brand-charcoal px-3.5 py-5">
      <div className="mb-6 px-2">
        <Logo variant="dark" height={34} />
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto">
        {items.map((item, i) => (
          <div key={item.path}>
            
            {item.section && item.section !== items[i - 1]?.section && (
              <p className="px-3 pb-1.5 pt-4 text-[11px] uppercase tracking-widest text-[#8E807B]">
                {item.section}
              </p>
            )}
            <NavLink to={item.path} className={linkClass}>
              {ICONS[item.icon]}
              <span>{item.label}</span>
            </NavLink>
          </div>
        ))}
      </nav>

      <div className="space-y-0.5">
        <NavLink to="/app/settings" className={linkClass}>
          <Settings size={18} />
          <span>Settings</span>
        </NavLink>

        <div className="mt-2 flex items-center gap-3 border-t border-white/10 px-2 pb-1 pt-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#94525A] text-xs font-semibold text-white">
            {user.initials}
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-semibold text-white">{user.name}</p>
            <p className="truncate text-xs text-[#A99A95]">{user.role}</p>
          </div>
        </div>

        <button
          onClick={signOut}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#CDBFBA] transition hover:bg-white/10"
        >
          <LogOut size={18} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}

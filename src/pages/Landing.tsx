
import { Link } from "react-router-dom";
import { ArrowRight, FileText, ScrollText, Sparkles, Workflow } from "lucide-react";
import type { ReactNode } from "react";
import Logo from "../components/Logo";
import FaqItem from "../components/FaqItem";
import { FAQS, FEATURES, STEPS } from "../data/landing";
import { DEMO_USERS, ROLES } from "../data/roles";

const ICONS: Record<string, ReactNode> = {
  sparkles: <Sparkles size={22} />,
  file: <FileText size={22} />,
  flow: <Workflow size={22} />,
  log: <ScrollText size={22} />,
};

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90";
const outlineBtn =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-brand-tint";

export default function Landing() {
  return (
    <div>
      <nav className="sticky top-0 z-10 border-b border-line bg-white">
        <div className="mx-auto flex h-[76px] max-w-[1360px] items-center gap-8 px-6 lg:px-10">
          <Logo height={36} />
          <div className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
            <a href="#features" className="hover:text-ink">Features</a>
            <a href="#how" className="hover:text-ink">How it works</a>
            <a href="#roles" className="hover:text-ink">Roles</a>
            <a href="#faq" className="hover:text-ink">FAQ</a>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Link to="/login" className={outlineBtn}>Sign in</Link>
            <Link to="/signup" className={primaryBtn}>Get started</Link>
          </div>
        </div>
      </nav>

      {/* ---------- Hero ---------- */}
      <section className="bg-gradient-to-br from-brand-cream to-brand-tint">
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
          <div>
            <span className="inline-block rounded-full border border-brand-brown/40 bg-brand-tint px-3 py-1 text-xs font-semibold">
              AI-assisted · Human-approved
            </span>
            <h1 className="mt-4 text-5xl font-bold leading-[1.1] lg:text-[56px]">
              Request approvals, <span className="text-[#94525A]">routed right.</span>
            </h1>
            <p className="mb-8 mt-5 max-w-lg text-lg text-muted">
              Approval Hub reads your university request, understands it, and sends it to the correct authority.
              People always make the final decision.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/login" className={`${primaryBtn} px-7 py-3.5 text-base`}>
                Sign in <ArrowRight size={18} />
              </Link>
              <a href="#how" className={`${outlineBtn} px-7 py-3.5 text-base`}>See how it works</a>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-[0_20px_50px_rgba(148,82,90,0.15)]">
            <div className="flex items-center justify-between">
              <b>New request</b>
              <span className="rounded-full border border-status-approved-b bg-status-approved px-3 py-0.5 text-xs font-semibold">
                AI 92%
              </span>
            </div>
            <div className="my-3 rounded-xl border border-line px-4 py-3 text-sm">
              I need medical leave from 10 to 12 October because of fever.
            </div>
            <div className="mb-3 rounded-lg border-l-[3px] border-brand-brown bg-brand-tint px-4 py-2.5 text-sm">
              Category: <b>Leave</b> · 3 days
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              {["Student", "HOD", "Vice Principal"].map((s, i) => (
                <span key={s} className="flex items-center gap-2">
                  {i > 0 && <span className="text-muted">→</span>}
                  <span className="rounded-lg bg-brand-tint px-3 py-1.5 font-medium">{s}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

     
      <section id="features" className="scroll-mt-24 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="text-center text-4xl font-bold">Everything in one place</h2>
          <p className="mb-10 mt-2 text-center text-muted">From submission to final decision.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-line bg-white p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-tint text-brand-brown">
                  {ICONS[f.icon]}
                </div>
                <h3 className="mb-1.5 text-xl font-semibold">{f.title}</h3>
                <p className="text-sm text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section id="how" className="scroll-mt-24 bg-white px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="text-center text-4xl font-bold">How it works</h2>
          <p className="mb-10 mt-2 text-center text-muted">Four simple steps.</p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.title} className="text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#94525A] font-display text-2xl font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="text-sm text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="roles" className="scroll-mt-24 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="text-center text-4xl font-bold">Built for every role</h2>
          <p className="mb-10 mt-2 text-center text-muted">Each role sees only what it needs.</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {ROLES.map((r) => (
              <div key={r} className="rounded-2xl border border-line bg-white p-5 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#94525A] text-sm font-semibold text-white">
                  {DEMO_USERS[r].initials}
                </div>
                <p className="text-sm font-semibold">{r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     
      <section id="faq" className="scroll-mt-24 px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-4xl font-bold">Frequently Asked Questions</h2>
          <p className="mb-8 mt-2 text-center text-muted">Have questions? We have answers.</p>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <FaqItem key={f.q} question={f.q} answer={f.a} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>
      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-[1280px] rounded-3xl bg-[#94525A] px-6 py-14 text-center text-white">
          <h2 className="text-4xl font-bold">Ready to simplify your requests?</h2>
          <p className="mb-6 mt-2 text-white/85">Sign in with your university account.</p>
          <Link
            to="/login"
            className="inline-flex rounded-xl bg-white px-7 py-3 text-sm font-semibold text-[#94525A] transition hover:bg-brand-tint"
          >
            Sign in
          </Link>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="bg-brand-charcoal px-6 pb-6 pt-14 text-[#CDBFBA] lg:px-10">
        <div className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="dark" height={34} />
            <p className="mt-4 max-w-xs text-sm">
              AI-assisted university request management. 
            </p>
          </div>
          {[
            { title: "Product", links: ["Features", "How it works", "Roles"] },
            { title: "Support", links: ["Help centre", "Contact", "FAQ"] },
            { title: "Legal", links: ["Privacy", "Terms", "Security"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-sm font-semibold text-white">{col.title}</h4>
              <ul className="space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 flex max-w-[1280px] justify-between border-t border-white/10 pt-4 text-xs text-[#8E807B]">
          <span>© 2026 Approval Hub. All rights reserved.</span>
          <span>Final Year Project</span>
        </div>
      </footer>
    </div>
  );
}

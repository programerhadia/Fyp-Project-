
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Button from "../components/Button";
import StatusBadge from "../components/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { useRequests } from "../context/RequestsContext";
import { useToast } from "../context/ToastContext";
import { analyse } from "../utils/fakeAi";
import type { AiResult } from "../utils/fakeAi";
import { CATEGORIES, ROUTE_LABELS } from "../data/workflows";
import type { Category } from "../types";

export default function NewRequest() {
  const { user } = useAuth();
  const { addRequest } = useRequests();
  const toast = useToast();
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiResult | null>(null);
  const [category, setCategory] = useState<Category | "">("");
  const [error, setError] = useState("");

  if (!user) return null;

  const lowConfidence = !!result && result.confidence < 70;

  const runAi = () => {
    if (!text.trim()) {
      setError("Please describe your request first.");
      return;
    }
    setError("");
    setResult(null);
    setLoading(true);
    // Nakli AI ko sochne ka thora waqt do
    setTimeout(() => {
      const r = analyse(text);
      setResult(r);
      setCategory(r.confidence < 70 ? "" : r.category);
      setLoading(false);
    }, 900);
  };

  const submit = () => {
    if (!result) return;
    if (!category) {
      setError("Please choose the correct category.");
      return;
    }
    const item = addRequest({ student: user.name, text, category, confidence: result.confidence, attachment: fileName || undefined });
    toast(`Request ${item.id} submitted and routed to HOD`);
    navigate("/app/my-requests");
  };

  return (
    <>
      <PageHeader title="New Request" subtitle="Describe your need in your own words. AI will suggest a category and routing path." />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Describe your request">
          <label className="mb-1.5 block text-xs font-medium">Request description</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Example: I need medical leave from 10 to 12 October because of fever."
            className="h-32 w-full resize-none rounded-xl border border-line bg-white p-3 text-sm outline-none focus:border-brand-rose"
          />
          <label className="mb-1.5 mt-4 block text-xs font-medium">Supporting document (optional)</label>
          <input
            type="file"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
            className="w-full rounded-xl border border-line bg-white p-2.5 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-tint file:px-3 file:py-1.5 file:text-sm"
          />
          {error && <p className="mt-3 text-sm text-status-rejected-b">{error}</p>}
          <div className="mt-5 flex gap-3">
            <Button onClick={runAi} disabled={loading}>Analyse with AI</Button>
          </div>
        </Card>

        <Card title="AI Understanding">
          {loading && (
            <div className="py-14 text-center">
              <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-line border-t-brand-brown" />
              <p className="font-semibold">Analysing your request...</p>
              <p className="text-sm text-muted">Classifying, picking out details, writing a summary</p>
            </div>
          )}

          {!loading && !result && <p className="text-sm text-muted">Enter your request and click Analyse with AI.</p>}

          {!loading && result && (
            <div>
              <div
                className={`mb-4 rounded-lg border-l-[3px] px-4 py-2.5 text-sm ${
                  lowConfidence ? "border-status-pending-b bg-[#FFF4CC]" : "border-brand-brown bg-brand-tint"
                }`}
              >
                {lowConfidence
                  ? "⚠ Confidence is below 70%. Please verify the category manually."
                  : "Suggested by AI. Please review before submitting."}
              </div>

              <p className="text-xs font-medium">Suggested category</p>
              <p className="mb-3 font-semibold">{result.category}</p>
              <p className="text-xs font-medium">Summary</p>
              <p className="mb-3 text-sm text-muted">{result.summary}</p>

              <div className="mb-1 flex items-center gap-2 text-xs font-medium">
                Confidence {result.confidence}%
                {lowConfidence && <StatusBadge status="Pending" label="Manual check" />}
              </div>
              <div className="mb-4 h-2 overflow-hidden rounded-full bg-line">
                <div
                  className={`h-full ${lowConfidence ? "bg-status-pending-b" : "bg-[#94525A]"}`}
                  style={{ width: `${result.confidence}%` }}
                />
              </div>

              {!lowConfidence && (
                <>
                  <p className="mb-2 text-xs font-medium">Route</p>
                  <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
                    {ROUTE_LABELS[category || result.category].map((s, i) => (
                      <span key={s} className="flex items-center gap-2">
                        {i > 0 && <span className="text-muted">→</span>}
                        <span className="rounded-lg bg-brand-tint px-3 py-1.5 font-medium">{s}</span>
                      </span>
                    ))}
                  </div>
                </>
              )}

              <label className="mb-1.5 block text-xs font-medium">{lowConfidence ? "Choose the correct category" : "Confirm category"}</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="mb-4 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none"
              >
                {lowConfidence && <option value="">Select category</option>}
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <Button onClick={submit}>Confirm &amp; Submit</Button>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}

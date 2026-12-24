
import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { Check, Undo2, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Button from "../components/Button";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import DocumentPreview from "../components/DocumentPreview";
import { useAuth } from "../context/AuthContext";
import { useRequests } from "../context/RequestsContext";
import { useToast } from "../context/ToastContext";
import { CHAINS } from "../data/workflows";
import type { Role } from "../types";

const BACK: Record<Role, string> = {
  Student: "/app/my-requests",
  HOD: "/app/queue",
  "University Administrator": "/app/queue",
  "Vice Principal": "/app/final-approvals",
  Principal: "/app/final-approvals",
  "IT Support Officer": "/app/tickets",
};

export default function RequestDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { requests, decide, complete, withdraw, resubmit } = useRequests();
  const toast = useToast();
  const navigate = useNavigate();

  const [comment, setComment] = useState("");
  const [forward, setForward] = useState<Role>("University Administrator");
  const [preview, setPreview] = useState(false);
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [editText, setEditText] = useState<string | null>(null);

  const r = requests.find((x) => x.id === `#${id}`);
  if (!user) return null;
  if (!r) return <Navigate to="/app/overview" replace />;

  const back = BACK[user.role];
  const isStudent = user.role === "Student";
  const isIT = user.role === "IT Support Officer";
  const open = r.status === "Pending" || r.status === "In review";
  const canAct = !isStudent && r.assignedTo === user.role && open;
  const chain = CHAINS[r.category];
  const idx = chain.indexOf(user.role);
  const isLast = idx === -1 || idx === chain.length - 1;
  const showForward = canAct && user.role === "HOD" && r.category === "Complaint";
  const lastStep = r.timeline[r.timeline.length - 1];
  const clean = r.summary.replace(/\.+$/, ""); 

  const approve = () => {
    decide(r.id, "approve", user.role, comment, showForward ? forward : undefined);
    toast(isLast ? `Request ${r.id} approved` : `Request ${r.id} approved and forwarded`);
    navigate(back);
  };
  const giveBack = () => {
    if (!comment.trim()) {
      setError("Please add a comment before returning the request.");
      return;
    }
    decide(r.id, "return", user.role, comment);
    toast(`Request ${r.id} returned to the student`);
    navigate(back);
  };
  const reject = () => {
    decide(r.id, "reject", user.role, reason);
    toast(`Request ${r.id} rejected`);
    navigate(back);
  };

  const dot = (i: number) =>
    i < r.timeline.length - 1
      ? "bg-success"
      : r.status === "Rejected"
        ? "bg-status-rejected-b"
        : r.status === "Approved" || r.status === "Completed"
          ? "bg-success"
          : "bg-[#94525A]";

  return (
    <>
      <PageHeader title="Request Review" subtitle="Human-in-the-loop approval and audit history." />
      <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        <Card>
          <div className="mb-1 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Request {r.id} · {r.category}</h2>
            <StatusBadge status={r.status} />
          </div>
          <p className="text-sm text-muted">{r.summary}</p>
          <p className="mt-1 text-sm text-muted">Student: {r.student} · Assigned to: {r.assignedTo === "Student" ? "You" : r.assignedTo} · Submitted {r.submitted}</p>

          {r.note && (r.status === "Returned" || r.status === "Rejected") && (
            <div className={`mt-4 rounded-lg border-l-[3px] px-4 py-3 text-sm ${r.status === "Returned" ? "border-status-returned-b bg-[#E3EEFE]" : "border-status-rejected-b bg-[#FDECEC]"}`}>
              <b>{lastStep.label}:</b> {r.note}
            </div>
          )}

          <p className="mb-1.5 mt-4 text-xs font-medium">Original request</p>
          {isStudent && r.status === "Returned" ? (
            <textarea
              value={editText ?? r.summary}
              onChange={(e) => setEditText(e.target.value)}
              className="h-24 w-full resize-none rounded-xl border border-line bg-white p-3 text-sm outline-none focus:border-brand-rose"
            />
          ) : (
            <div className="rounded-xl border border-line px-4 py-3 text-sm">“{clean}. Please approve my request.”</div>
          )}

          <p className="mb-1.5 mt-4 text-xs font-medium">AI summary</p>
          <div className="flex items-center gap-2 text-sm text-muted">
            {clean}.
            <StatusBadge status="Approved" label={`Confidence ${r.confidence}%`} />
          </div>

          {r.attachment && (
            <>
              <p className="mb-1.5 mt-4 text-xs font-medium">Attachment</p>
              <div className="flex items-center justify-between rounded-xl border border-line px-4 py-2.5 text-sm">
                <span>📎 {r.attachment}</span>
                <button onClick={() => setPreview(true)} className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-medium hover:bg-brand-tint">
                  Preview
                </button>
              </div>
            </>
          )}

          <div className="mt-4 rounded-lg border-l-[3px] border-brand-brown bg-brand-tint px-4 py-3 text-sm">
            AI assists with classification and summaries. Final decisions are made by authorized humans.
          </div>

          {showForward && (
            <>
              <label className="mb-1.5 mt-4 block text-xs font-medium">Forward to</label>
              <select
                value={forward}
                onChange={(e) => setForward(e.target.value as Role)}
                className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none"
              >
                <option>University Administrator</option>
                <option>Vice Principal</option>
              </select>
              <p className="mt-1.5 text-xs text-muted">Allowed by the workflow for Complaints: University Administrator or Vice Principal</p>
            </>
          )}

          {(canAct || (isIT && canAct)) && (
            <>
              <label className="mb-1.5 mt-4 block text-xs font-medium">{isIT ? "Resolution notes" : "Decision comment"}</label>
              <textarea
                value={comment}
                onChange={(e) => { setComment(e.target.value); setError(""); }}
                placeholder={isIT ? "Describe troubleshooting or resolution" : "Add an approval, rejection or correction comment"}
                className="h-24 w-full resize-none rounded-xl border border-line bg-white p-3 text-sm outline-none focus:border-brand-rose"
              />
            </>
          )}
          {error && <p className="mt-2 text-sm text-status-rejected-b">{error}</p>}

          <div className="mt-5 flex flex-wrap gap-3">
            {canAct && !isIT && (
              <>
                <Button variant="approve" onClick={approve}><Check size={16} /> {isLast ? "Approve" : "Approve & Forward"}</Button>
                <Button variant="returned" onClick={giveBack}><Undo2 size={16} /> Return</Button>
                <Button variant="reject" onClick={() => setRejecting(true)}><X size={16} /> Reject</Button>
              </>
            )}
            {canAct && isIT && (
              <>
                <Button variant="approve" onClick={() => { complete(r.id); toast(`Ticket ${r.id} marked completed`); navigate(back); }}>Mark Completed</Button>
                <Button variant="secondary" onClick={() => toast("Marked as pending resolution")}>Pending Resolution</Button>
              </>
            )}
            {isStudent && r.status === "Returned" && (
              <Button onClick={() => { resubmit(r.id, editText ?? r.summary); toast(`Request ${r.id} resubmitted`); navigate(back); }}>
                Edit &amp; Resubmit
              </Button>
            )}
            {isStudent && open && (
              <Button variant="secondary" onClick={() => { withdraw(r.id); toast(`Request ${r.id} withdrawn`); navigate(back); }}>
                Withdraw if pending
              </Button>
            )}
            {(r.status === "Approved" || r.status === "Completed") && r.assignedTo !== "IT Support Officer" || (isStudent && r.status === "Approved") ? (
              <Link to={`/app/letter/${r.id.replace("#", "")}`} className="inline-flex items-center rounded-xl bg-brand-gradient px-4 py-2 text-sm font-semibold text-white">
                View approval letter
              </Link>
            ) : null}
            <Button variant="secondary" onClick={() => navigate(back)}>Close</Button>
          </div>
        </Card>

        <Card title="Approval Timeline" className="self-start">
          <ol className="relative ml-1.5 border-l-2 border-line">
            {r.timeline.map((t, i) => (
              <li key={i} className="relative pb-5 pl-6 last:pb-1">
                <span className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full ${dot(i)}`} />
                <p className="text-sm font-semibold">{t.label}</p>
                <p className="text-xs text-muted">{t.date}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      {preview && r.attachment && <DocumentPreview fileName={r.attachment} onClose={() => setPreview(false)} />}

      {rejecting && (
        <Modal onClose={() => setRejecting(false)}>
          <div className="p-6">
            <h2 className="text-xl font-semibold">Reject this request?</h2>
            <p className="mt-2 text-sm text-muted">Request {r.id} will be closed and the student will be notified. A comment is required.</p>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Reason for rejection..."
              className="my-4 h-24 w-full resize-none rounded-xl border border-line p-3 text-sm outline-none"
            />
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setRejecting(false)}>Cancel</Button>
              <button
                disabled={!reason.trim()}
                onClick={reject}
                className="rounded-xl bg-[#E03131] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
              >
                Reject request
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

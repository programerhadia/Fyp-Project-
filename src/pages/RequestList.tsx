
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import RequestListCard from "../components/RequestListCard";
import { useAuth } from "../context/AuthContext";
import { useRequests } from "../context/RequestsContext";

export type ListKind = "mine" | "queue" | "final" | "all" | "tickets" | "history";

const META: Record<ListKind, { title: string; subtitle: string; card: string }> = {
  mine: { title: "My Requests", subtitle: "Review request status, history, and next actions.", card: "Requests" },
  queue: { title: "Approval Queue", subtitle: "Requests waiting for your decision.", card: "Requests" },
  final: { title: "Final Approvals", subtitle: "Requests waiting for your final decision.", card: "Requests" },
  all: { title: "All Requests", subtitle: "Read-only view of every request in the department.", card: "All requests" },
  tickets: { title: "Assigned Tickets", subtitle: "Tickets waiting for resolution.", card: "Tickets" },
  history: { title: "Resolution History", subtitle: "Tickets you have already resolved.", card: "Resolved tickets" },
};

export default function RequestList({ kind }: { kind: ListKind }) {
  const { user } = useAuth();
  const { requests } = useRequests();
  if (!user) return null;

  const open = (s: string) => s === "Pending" || s === "In review";
  const rows = requests.filter((r) => {
    switch (kind) {
      case "mine": return r.student === user.name;
      case "queue":
      case "final": return r.assignedTo === user.role && open(r.status);
      case "tickets": return r.category === "IT Support" && r.assignedTo === user.role && r.status === "Pending";
      case "history": return r.category === "IT Support" && (r.status === "Completed" || r.status === "Approved");
      default: return true;
    }
  });

  const m = META[kind];
  return (
    <>
      <PageHeader title={m.title} subtitle={m.subtitle} />
      <RequestListCard
        title={m.card}
        rows={rows}
        emptyText={kind === "mine" ? "Create your first request and track it here." : "Nothing is waiting here right now."}
        action={
          kind === "mine" ? (
            <Link to="/app/new-request" className="rounded-xl bg-brand-gradient px-4 py-2 text-sm font-semibold text-white">
              + New Request
            </Link>
          ) : undefined
        }
      />
    </>
  );
}

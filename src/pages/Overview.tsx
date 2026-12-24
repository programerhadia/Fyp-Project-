
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import StatCards from "../components/StatCards";
import Card from "../components/Card";
import RequestsTable from "../components/RequestsTable";
import { useAuth } from "../context/AuthContext";
import { useRequests } from "../context/RequestsContext";
import type { Role } from "../types";


const VIEW_ALL: Record<Role, string> = {
  Student: "/app/my-requests",
  HOD: "/app/queue",
  "University Administrator": "/app/all-requests",
  "Vice Principal": "/app/final-approvals",
  Principal: "/app/final-approvals",
  "IT Support Officer": "/app/tickets",
};

export default function Overview() {
  const { user } = useAuth();
  const { requests } = useRequests();
  if (!user) return null;


  const rows =
    user.role === "Student"
      ? requests.filter((r) => r.student === user.name)
      : user.role === "HOD" || user.role === "University Administrator"
        ? requests
        : user.role === "IT Support Officer"
          ? requests.filter((r) => r.category === "IT Support" && r.assignedTo === user.role)
          : requests.filter((r) => r.assignedTo === user.role);

  const isIT = user.role === "IT Support Officer";

  return (
    <>
      <PageHeader
        title={`Welcome, ${user.name}`}
        subtitle={isIT ? "Track assigned tickets and resolutions." : "Track university requests and act on assigned work."}
      />
      <StatCards rows={rows} labels={isIT ? ["Total tickets", "Pending", "Resolved", "Returned"] : undefined} />
      <Card
        title={isIT ? "Recent tickets" : "Recent requests"}
        action={<Link to={VIEW_ALL[user.role]} className="text-sm font-semibold text-[#8A3F55]">View all</Link>}
      >
        {rows.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted">Nothing to show yet.</p>
        ) : (
          <RequestsTable rows={rows.slice(0, 5)} />
        )}
      </Card>
    </>
  );
}

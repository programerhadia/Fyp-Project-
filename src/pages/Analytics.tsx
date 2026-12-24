
import { Printer } from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCards from "../components/StatCards";
import BarChart from "../components/BarChart";
import Card from "../components/Card";
import Button from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { useRequests } from "../context/RequestsContext";
import { CHARTS } from "../data/admin";

export default function Analytics() {
  const { user } = useAuth();
  const { requests } = useRequests();
  if (!user) return null;

  const isHod = user.role === "HOD";
  const isAdmin = user.role === "University Administrator";

  return (
    <>
      <PageHeader
        title={isHod ? "Department Analytics" : "Reports"}
        subtitle={isHod ? "Request analytics for your department." : "Request analytics and exports."}
      />
      <StatCards rows={requests} />

      <div className="grid gap-5 lg:grid-cols-2">
        {isHod && (
          <>
            <BarChart title="Requests by category" {...CHARTS.byCategory} />
            <BarChart title="Requests per month" {...CHARTS.perMonth} />
          </>
        )}
        {isAdmin && (
          <>
            <BarChart title="AI accuracy (%)" {...CHARTS.aiAccuracy} />
            <BarChart title="Avg. processing days" {...CHARTS.processingDays} />
          </>
        )}
        {!isHod && !isAdmin && (
          <>
            <BarChart title="Decisions" {...CHARTS.decisions} />
            <BarChart title="Avg. days to decide" {...CHARTS.daysToDecide} />
          </>
        )}
      </div>

      <Card title="Export reports" className="mt-5">
        <p className="mb-4 text-sm text-muted">Print or save this report as a PDF.</p>
        <Button variant="secondary" onClick={() => window.print()}><Printer size={16} /> Print / Save PDF</Button>
      </Card>
    </>
  );
}

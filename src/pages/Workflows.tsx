
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Button from "../components/Button";
import { useToast } from "../context/ToastContext";
import { CATEGORIES, ROUTE_LABELS } from "../data/workflows";

export default function Workflows() {
  const toast = useToast();

  return (
    <>
      <PageHeader title="Workflow Builder" subtitle="The administrator sets who approves each category. Rules, not AI, decide the route." />
      <Card>
        {CATEGORIES.map((c) => (
          <div key={c} className="mb-5">
            <h3 className="mb-2 text-lg font-semibold">{c}</h3>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              {ROUTE_LABELS[c].map((s, i) => (
                <span key={s} className="flex items-center gap-2">
                  {i > 0 && <span className="text-muted">→</span>}
                  <span className="rounded-lg bg-brand-tint px-3 py-1.5 font-medium">{i + 1} {s}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
        <Button onClick={() => toast("Workflow saved")}>Save workflow</Button>
      </Card>
    </>
  );
}

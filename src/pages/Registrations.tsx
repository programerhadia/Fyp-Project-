
import { useState } from "react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Button from "../components/Button";
import StatusBadge from "../components/StatusBadge";
import { useToast } from "../context/ToastContext";
import { REGISTRATIONS } from "../data/admin";

export default function Registrations() {
  const [list, setList] = useState(REGISTRATIONS);
  const toast = useToast();

  const remove = (id: number, message: string) => {
    setList((prev) => prev.filter((x) => x.id !== id));
    toast(message);
  };

  return (
    <>
      <PageHeader title="Registration Approvals" subtitle="Verify the ID, then activate the requested role." />
      <Card title="Pending registrations">
        <div className="mb-4 rounded-lg border-l-[3px] border-brand-brown bg-brand-tint px-4 py-3 text-sm">
          Users choose a role at sign-up. The role is activated only after you verify their university ID.
        </div>
        {list.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted">No pending registrations.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="text-[11px] uppercase tracking-widest text-muted">
                  {["Name", "University ID", "Requested role", "Status", "Action"].map((h) => (
                    <th key={h} className="px-2.5 py-3 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {list.map((x) => (
                  <tr key={x.id} className="border-t border-line">
                    <td className="px-2.5 py-3">{x.name}</td>
                    <td className="px-2.5 py-3">{x.uid}</td>
                    <td className="px-2.5 py-3">{x.role}</td>
                    <td className="px-2.5 py-3"><StatusBadge status="Pending" /></td>
                    <td className="px-2.5 py-3">
                      <div className="flex gap-2">
                        <Button variant="approve" className="!px-3 !py-1.5 text-xs" onClick={() => remove(x.id, `${x.name} approved as ${x.role}`)}>Approve</Button>
                        <Button variant="secondary" className="!px-3 !py-1.5 text-xs" onClick={() => remove(x.id, `${x.name} rejected`)}>Reject</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}


import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Button from "../components/Button";
import StatusBadge from "../components/StatusBadge";
import { useToast } from "../context/ToastContext";
import { ROLE_PERMISSIONS, USERS } from "../data/admin";

export default function UsersRoles() {
  const toast = useToast();

  return (
    <>
      <PageHeader title="Users & Roles" subtitle="Assign and manage role-based access." />
      <Card title="Role permissions" className="mb-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ROLE_PERMISSIONS.map((p) => (
            <div key={p.role} className="rounded-xl border-l-[3px] border-brand-brown bg-brand-tint px-4 py-3">
              <p className="font-semibold">{p.role}</p>
              <p className="text-xs text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Users" action={<Button onClick={() => toast("Add user form is not part of this prototype")}>+ Add user</Button>}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] text-left text-sm">
            <thead>
              <tr className="text-[11px] uppercase tracking-widest text-muted">
                {["Name", "Role", "Status", "Action"].map((h) => <th key={h} className="px-2.5 py-3 font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {USERS.map((u) => (
                <tr key={u.name} className="border-t border-line">
                  <td className="px-2.5 py-3">{u.name}</td>
                  <td className="px-2.5 py-3">{u.role}</td>
                  <td className="px-2.5 py-3"><StatusBadge status="Approved" label="Active" /></td>
                  <td className="px-2.5 py-3">
                    <button onClick={() => toast("Edit user is not part of this prototype")} className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-medium hover:bg-brand-tint">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

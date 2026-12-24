// Notification settings
import { useState } from "react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Button from "../components/Button";
import Toggle from "../components/Toggle";
import { useToast } from "../context/ToastContext";
import { NOTIFICATION_PREFS } from "../data/admin";

export default function Settings() {
  const [prefs, setPrefs] = useState(NOTIFICATION_PREFS);
  const toast = useToast();

  const flipEmail = (i: number, value: boolean) =>
    setPrefs((prev) => prev.map((p, idx) => (idx === i ? { ...p, email: value } : p)));

  return (
    <>
      <PageHeader title="Settings" subtitle="Choose which alerts you receive and how." />
      <div className="max-w-3xl">
        <Card title="Notification settings">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-[11px] uppercase tracking-widest text-muted">
                <th className="px-2.5 py-3 font-medium">Alert</th>
                <th className="w-24 px-2.5 py-3 text-right font-medium">Email</th>
              </tr>
            </thead>
            <tbody>
              {prefs.map((p, i) => (
                <tr key={p.label} className="border-t border-line">
                  <td className="px-2.5 py-3.5">
                    <p className="font-medium">{p.label}</p>
                    <p className="text-xs text-muted">{p.hint}</p>
                  </td>
                  <td className="px-2.5 py-3.5 text-right">
                    <div className="inline-flex justify-end">
                      <Toggle on={p.email} onChange={(v) => flipEmail(i, v)} label={`${p.label} email`} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-5">
            <Button onClick={() => toast("Settings saved")}>Save changes</Button>
          </div>
        </Card>
      </div>
    </>
  );
}

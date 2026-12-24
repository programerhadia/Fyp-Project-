
import { Mail, MapPin } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Button from "../components/Button";
import { useToast } from "../context/ToastContext";

export default function Help() {
  const toast = useToast();

  return (
    <>
      <PageHeader title="Help"  />
      <div className="mx-auto mt-10 max-w-md">
        <Card title="Need help?">
          <p className="mb-4 text-sm text-muted">Contact the University Administrator office.</p>
          <div className="mb-2.5 flex items-center gap-2.5 rounded-xl border border-line bg-white px-4 py-2.5 text-sm">
            <Mail size={16} className="text-muted" />
            <span>support@approvalhub.edu.pk</span>
          </div>
          <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-line bg-white px-4 py-2.5 text-sm">
            <MapPin size={16} className="text-muted" />
            <span>Computer Science Office</span>
          </div>
          <Button onClick={() => toast("Message sent to support")}>Contact support</Button>
        </Card>
      </div>
    </>
  );
}

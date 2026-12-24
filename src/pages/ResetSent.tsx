
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import AuthLayout from "../layouts/AuthLayout";
import AuthButton from "../components/AuthButton";
import StatusBadge from "../components/StatusBadge";

export default function ResetSent() {
  return (
    <AuthLayout title="Reset Request Sent" subtitle="Your request has been sent to the University Administrator.">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-brown">
        <ShieldCheck size={30} />
      </div>

      <p className="mb-4 text-sm text-[#6b5d59]">
        Your password reset request is waiting for approval. You will be able to set a new password once it is approved.
      </p>

      <div className="mb-5 flex items-center justify-between rounded-xl bg-white px-4 py-3 text-left text-sm">
        <span className="font-medium">Request status</span>
        <StatusBadge status="Pending" />
      </div>

      <Link to="/login">
        <AuthButton type="button" className="!py-2.5 !text-base">Back to Sign In</AuthButton>
      </Link>
      <Link to="/login" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8A3F55]">
        <ArrowLeft size={16} /> Back to sign in
      </Link>
    </AuthLayout>
  );
}

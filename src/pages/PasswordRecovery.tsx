
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, User } from "lucide-react";
import AuthLayout from "../layouts/AuthLayout";
import FormField from "../components/FormField";
import AuthButton from "../components/AuthButton";

export default function PasswordRecovery() {
  const navigate = useNavigate();
  const [uid, setUid] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!uid.trim()) {
      setError("Please enter your university ID.");
      return;
    }
    navigate("/reset-sent");
  };

  return (
    <AuthLayout title="Password Recovery" subtitle="University Administrator–authorized reset request">
      <form onSubmit={handleSubmit} className="space-y-3 text-left">
        <FormField
          icon={<User size={18} fill="currentColor" />}
          placeholder="University ID / username"
          value={uid}
          onChange={(e) => setUid(e.target.value)}
        />
        {error && <p className="text-xs text-status-rejected-b">{error}</p>}
        <AuthButton type="submit" className="mt-2">
          Request Reset <ArrowRight size={18} />
        </AuthButton>
      </form>

      <Link to="/login" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8A3F55]">
        <ArrowLeft size={16} /> Back to sign in
      </Link>
    </AuthLayout>
  );
}

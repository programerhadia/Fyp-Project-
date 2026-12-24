// Create Account page. 
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown, Lock, Mail, User } from "lucide-react";
import AuthLayout from "../layouts/AuthLayout";
import FormField from "../components/FormField";
import AuthButton from "../components/AuthButton";
import { ROLES } from "../data/roles";
import type { Role } from "../types";

export default function SignUp() {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("Student");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const filled = ["name", "uid", "email", "password"].every((k) => String(data.get(k) ?? "").trim());
    if (!filled) {
      setError("Please fill in all fields.");
      return;
    }
    navigate("/login", {
      state: { notice: "Account created. You can sign in after the University Administrator verifies your ID." },
    });
  };

  return (
    <AuthLayout title="Create Account" subtitle="Register with your university details">
      <form onSubmit={handleSubmit} className="space-y-2.5 text-left">
        <FormField name="name" icon={<User size={18} fill="currentColor" />} placeholder="Full name" />
        <FormField name="uid" icon={<User size={18} fill="currentColor" />} placeholder="University ID (roll number / staff ID)" />
        <FormField name="email" type="email" icon={<Mail size={18} />} placeholder="University email" />
        <FormField name="password" type="password" icon={<Lock size={18} fill="currentColor" />} placeholder="Password" />

        {/* Role chunne ka dropdown */}
        <label className="relative flex h-11 items-center gap-3 rounded-xl border border-[#EFD0CC] bg-[#FAE6E3] px-4">
          <User size={18} fill="currentColor" />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            className="w-full appearance-none bg-transparent text-sm outline-none"
            aria-label="Select your role"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <ChevronDown size={18} className="pointer-events-none absolute right-4" />
        </label>

        <p className="text-xs text-[#6b5d59]">Your role is activated after the University Administrator verifies your ID.</p>
        {error && <p className="text-xs text-status-rejected-b">{error}</p>}

        <AuthButton type="submit" className="!py-2.5 !text-base">
          Create account <ArrowRight size={18} />
        </AuthButton>
      </form>

      <p className="mt-4 text-sm">
        Already registered?{" "}
        <Link to="/login" className="font-semibold text-[#8A3F55]">
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}

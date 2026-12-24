// Login page 
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Lock, User } from "lucide-react";
import AuthLayout from "../layouts/AuthLayout";
import FormField from "../components/FormField";
import AuthButton from "../components/AuthButton";
import GoogleIcon from "../components/GoogleIcon";
import { useAuth } from "../context/AuthContext";
import { DEMO_USERS, ROLES } from "../data/roles";

export default function Login() {
  const { loginByEmail } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const notice = (location.state as { notice?: string } | null)?.notice;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }
    if (loginByEmail(email)) {
      navigate("/app/overview");
    } else {
      setError("Account not found. Use one of the demo emails below.");
    }
  };

  return (
    <AuthLayout title="Welcome Back!" subtitle="Sign in to continue to your account">
      {notice && <p className="mb-3 rounded-xl bg-white px-3 py-2 text-xs text-success">{notice}</p>}

      <form onSubmit={handleSubmit} className="space-y-2.5 text-left">
        <FormField
          icon={<User size={18} fill="currentColor" />}
          placeholder="Email Address or Username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <FormField
          icon={<Lock size={18} fill="currentColor" />}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-xs text-status-rejected-b">{error}</p>}

        <div className="flex items-center justify-between py-1 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4 rounded accent-brand-brown" />
            Remember Me
          </label>
          <Link to="/recovery" className="font-semibold text-[#8A3F55]">
            Forgot Password?
          </Link>
        </div>

        <AuthButton type="submit" className="!py-2.5 !text-base">
          Sign In <ArrowRight size={18} />
        </AuthButton>
      </form>

      <div className="my-3 flex items-center gap-3 text-xs text-[#6b5d59]">
        <span className="h-px flex-1 bg-[#E3C9C5]" />
        or
        <span className="h-px flex-1 bg-[#E3C9C5]" />
      </div>

      <AuthButton variant="outline" type="button" className="!py-2.5 !text-sm font-medium">
        <GoogleIcon /> Continue with Google
      </AuthButton>

      <p className="mt-4 text-sm">
        Don’t have an account?{" "}
        <Link to="/signup" className="font-semibold text-[#8A3F55]">
          Sign Up
        </Link>
      </p>

      {/*  demo */}
      <details className="mt-3 rounded-xl bg-white/70 px-3 py-2 text-left text-xs">
        <summary className="cursor-pointer font-medium text-[#8A3F55]">Demo accounts (any password)</summary>
        <ul className="mt-1.5 space-y-0.5 text-muted">
          {ROLES.map((r) => (
            <li key={r}>
              <span className="font-medium text-ink">{r}:</span> {DEMO_USERS[r].email}
            </li>
          ))}
        </ul>
      </details>
    </AuthLayout>
  );
}

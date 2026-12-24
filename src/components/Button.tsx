
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "approve" | "returned" | "reject";

const variants: Record<Variant, string> = {
  primary: "bg-brand-gradient text-white border border-transparent hover:opacity-90",
  secondary: "bg-white text-ink border border-line hover:bg-brand-tint",
  approve: "bg-success text-white border border-transparent hover:opacity-90",
  returned: "bg-white text-ink border border-status-returned-b hover:bg-blue-50",
  reject: "bg-white text-status-rejected-b border border-status-rejected-b hover:bg-red-50",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export default function Button({ variant = "primary", className = "", children, ...rest }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

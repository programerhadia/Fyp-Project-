import type { ButtonHTMLAttributes } from "react";

interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
}

export default function AuthButton({ variant = "primary", className = "", children, ...rest }: AuthButtonProps) {
  const style =
    variant === "primary"
      ? "bg-brand-gradient text-white hover:opacity-90"
      : "border-[1.5px] border-brand-rose bg-transparent text-ink hover:bg-white/60";

  return (
    <button
      className={`flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition ${style} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

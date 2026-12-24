
import { useState } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  icon: ReactNode; 
}

export default function FormField({ icon, type = "text", className = "", ...rest }: FormFieldProps) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <label className={`flex h-10 items-center gap-3 rounded-xl border border-[#EFD0CC] bg-[#FAE6E3] px-3.5 text-ink transition focus-within:border-[#8A3F55] ${className}`}>
      <span className="shrink-0 text-[#5C4A46]">{icon}</span>
      <input
        type={isPassword && show ? "text" : type}
        className="w-full bg-transparent text-sm outline-none placeholder:text-[#85726D]"
        {...rest}
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label="Show or hide password"
          className="text-[#5C4A46] hover:text-ink"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}
    </label>
  );
}

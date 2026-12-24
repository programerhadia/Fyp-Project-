
import logoLight from "../assets/logo-light.svg";
import logoDark from "../assets/logo-dark.svg";

interface LogoProps {
  variant?: "light" | "dark";
  height?: number; 
  className?: string;
}

export default function Logo({ variant = "light", height = 36, className = "" }: LogoProps) {
  return (
    <img
      src={variant === "dark" ? logoDark : logoLight}
      alt="Approval Hub"
      style={{ height }}
      className={className}
    />
  );
}

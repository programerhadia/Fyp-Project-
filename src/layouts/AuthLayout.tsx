
import type { ReactNode } from "react";
import Logo from "../components/Logo";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4 py-3">
      <div className="relative w-full max-w-[440px] rounded-[24px] border border-[#F2DCD8] bg-[#FFF4F2] px-6 pb-6 pt-11 text-center sm:px-9">
      
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]">
          <div className="absolute -right-[35px] -top-[70px] h-[125px] w-[135px] rounded-full bg-[#EBCACA]" />
          <div className="absolute -right-[35px] -top-[80px] h-[125px] w-[130px] rounded-full bg-[#8A4456]" />
        </div>

        <div className="relative">
          <div className="flex justify-center">
            <Logo height={38} />
          </div>
          <h1 className="mb-1 mt-4 text-[28px] font-bold leading-tight">{title}</h1>
          <p className="mb-4 text-sm text-[#6b5d59]">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

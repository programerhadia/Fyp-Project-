
import type { ReactNode } from "react";

interface CardProps {
  title?: string;
  action?: ReactNode; // title ke saamne wala button ya link
  children: ReactNode;
  className?: string;
}

export default function Card({ title, action, children, className = "" }: CardProps) {
  return (
    <section className={`rounded-2xl border border-line bg-white p-5 ${className}`}>
      {(title || action) && (
        <div className="mb-3 flex items-center justify-between">
          {title && <h2 className="text-lg font-semibold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

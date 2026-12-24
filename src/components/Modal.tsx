
import type { ReactNode } from "react";

interface ModalProps {
  onClose: () => void;
  children: ReactNode;
  width?: string; 
}

export default function Modal({ onClose, children, width = "max-w-md" }: ModalProps) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-brand-charcoal/60 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className={`w-full ${width} rounded-2xl bg-white shadow-xl`} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

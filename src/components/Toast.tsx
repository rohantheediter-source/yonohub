import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 animate-toast-in pointer-events-none"
    >
      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-gradient-to-r from-[#053B14] to-[#0B6B2A] text-white text-sm font-medium shadow-[0_12px_28px_-6px_rgba(5,59,20,0.45),0_0_14px_rgba(31,224,74,0.28)] border border-[#1FE04A]/50">
        <CheckCircle2 className="w-4 h-4 text-[#2BFF5A] flex-shrink-0" />
        <span>{message}</span>
      </div>
    </div>
  );
};

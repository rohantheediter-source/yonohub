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
      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#173B6C] text-white text-sm font-medium shadow-xl shadow-[#0F2A4E]/25 border border-white/15">
        <CheckCircle2 className="w-4 h-4 text-[#5EEAD4] flex-shrink-0" />
        <span>{message}</span>
      </div>
    </div>
  );
};

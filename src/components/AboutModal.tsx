import React, { useEffect } from 'react';
import { X, ShieldCheck, Layers, CheckCircle2, Award } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#053B14]/55 backdrop-blur-xs"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-[#F2F7F3] border border-[#BFE3C8] rounded-2xl shadow-[var(--shadow-elevated)] overflow-hidden z-10 max-h-[90vh] flex flex-col animate-modal-in">
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#053B14] to-[#0B6B2A] border-b border-[#1FE04A]/35">
          <div className="flex items-center gap-3">
            <BrandMark size="lg" />
            <div>
              <h2 id="about-modal-title" className="text-lg font-extrabold text-white">
                About YonoHub
              </h2>
              <p className="text-xs font-medium text-[#BFE3C8]">
                Mobile games directory &amp; app links
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close about dialog"
            className="p-2 rounded-lg bg-[#053B14]/65 border border-[#1FE04A]/40 text-white hover:text-[#2BFF5A] hover:border-[#1FE04A] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B6B2A]">Our Mission</h3>
            <p className="text-sm text-[#4C6B58] leading-relaxed">
              YonoHub organizes Diwa, Rummy, Jaiho, Yono, and Spin mobile game listings with fast
              search, clear category filters, local bookmarks, and direct app links.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-white border border-[#BFE3C8] shadow-[var(--shadow-card)] space-y-1.5">
              <ShieldCheck className="w-5 h-5 text-[#0B6B2A]" />
              <h4 className="text-sm font-bold text-[#0F2A18]">18+ Only</h4>
              <p className="text-xs text-[#4C6B58] leading-relaxed">
                Intended for adult users. Please follow applicable local regulations.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#BFE3C8] shadow-[var(--shadow-card)] space-y-1.5">
              <Layers className="w-5 h-5 text-[#0B6B2A]" />
              <h4 className="text-sm font-bold text-[#0F2A18]">Structured Catalog</h4>
              <p className="text-xs text-[#4C6B58] leading-relaxed">
                Fast search, genre filters, offline tags, and local bookmarks built in.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#BFE3C8] shadow-[var(--shadow-card)] space-y-1.5">
              <Award className="w-5 h-5 text-[#0B6B2A]" />
              <h4 className="text-sm font-bold text-[#0F2A18]">Editorial Focus</h4>
              <p className="text-xs text-[#4C6B58] leading-relaxed">
                Clean specifications and concise highlights for quick comparisons.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#BFE3C8] space-y-1 text-xs text-[#4C6B58]">
            <div className="font-bold text-[#0F2A18] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0B6B2A]" />
              <span>Privacy-First Local Storage</span>
            </div>
            <p className="leading-relaxed">
              Your saved titles stay strictly in your browser&apos;s local storage and are never
              transmitted externally.
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg btn-navy text-sm font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

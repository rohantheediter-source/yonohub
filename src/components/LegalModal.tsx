import React, { useEffect } from 'react';
import { X, Shield, FileText } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#053B14]/55 backdrop-blur-xs"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-[#F2F7F3] border border-[#BFE3C8] rounded-2xl shadow-[var(--shadow-elevated)] overflow-hidden z-10 max-h-[85vh] flex flex-col animate-modal-in">
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-gradient-to-r from-[#053B14] to-[#0B6B2A] border-b border-[#1FE04A]/35">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1FE04A] text-[#053B14] flex items-center justify-center flex-shrink-0">
              {isPrivacy ? <Shield className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
            </div>
            <div>
              <h3 id="legal-modal-title" className="text-base font-extrabold text-white">
                {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
              </h3>
              <p className="text-xs font-medium text-[#BFE3C8]">Updated December 2026</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-lg bg-[#053B14]/65 border border-[#1FE04A]/40 text-white hover:text-[#2BFF5A] hover:border-[#1FE04A] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-3 text-sm text-[#4C6B58] leading-relaxed overflow-y-auto">
          {isPrivacy ? (
            <>
              <div className="p-4 rounded-xl bg-white border border-[#BFE3C8]">
                <h4 className="font-bold text-[#0F2A18] mb-1">1. No Account Required</h4>
                <p>
                  YonoHub does not require account registration, payment details, or personal
                  identification to browse games or filter categories.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#BFE3C8]">
                <h4 className="font-bold text-[#0F2A18] mb-1">2. Local Storage</h4>
                <p>
                  Saved games are stored solely in your browser&apos;s local storage so your list
                  persists across visits without being sent to external servers.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#BFE3C8]">
                <h4 className="font-bold text-[#0F2A18] mb-1">3. Feedback Form</h4>
                <p>
                  The contact form in this build runs client-side and does not transmit your
                  message to third-party trackers.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="p-4 rounded-xl bg-white border border-[#BFE3C8]">
                <h4 className="font-bold text-[#0F2A18] mb-1">1. Directory Platform</h4>
                <p>
                  YonoHub provides an organized index of third-party mobile game apps with direct
                  outbound links for discovery and download.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#BFE3C8]">
                <h4 className="font-bold text-[#0F2A18] mb-1">2. 18+ Responsible Use</h4>
                <p>
                  Some linked apps may involve real-money games of skill or chance. This website
                  is intended for users aged 18+ and does not guarantee any outcomes. Users are
                  responsible for complying with local laws.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#BFE3C8]">
                <h4 className="font-bold text-[#0F2A18] mb-1">3. Acceptable Use</h4>
                <p>
                  Users agree to use this site lawfully and refrain from disrupting site
                  functionality or misrepresenting listed titles.
                </p>
              </div>
            </>
          )}

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg btn-navy text-sm font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

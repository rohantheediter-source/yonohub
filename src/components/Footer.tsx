import React from 'react';
import { ShieldCheck, ArrowUp, Plus } from 'lucide-react';
import type { GameCategory } from '../types/game';
import { CATEGORIES_LIST } from '../data/gamesData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenAbout: () => void;
  onOpenContact: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onSelectCategory: (category: GameCategory) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC<FooterProps> = ({
  onOpenAbout,
  onOpenContact,
  onOpenPrivacy,
  onOpenTerms,
  onSelectCategory,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-gradient-to-r from-[#053B14] to-[#0B6B2A] text-white border-t border-[#1FE04A]/40 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <BrandMark size="md" />
              <span className="text-lg font-extrabold tracking-tight text-white">
                Yono<span className="text-[#2BFF5A]">Hub</span>
              </span>
            </div>
            <p className="text-sm text-[#D7ECDD] leading-relaxed max-w-xs">
              An organized mobile games directory featuring Diwa, Rummy, Jaiho, Yono, and Spin
              collections in one clean interface.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1FE04A] text-[#053B14] text-xs font-bold shadow-[0_0_12px_rgba(31,224,74,0.3)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#053B14]" />
              <span>18+ Responsible Play</span>
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#2BFF5A]">Browse</h4>
            <ul className="space-y-2 text-sm text-[#E4F2E8]">
              {CATEGORIES_LIST.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="hover:text-[#2BFF5A] font-medium transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#2BFF5A]">
              Directory
            </h4>
            <ul className="space-y-2 text-sm text-[#E4F2E8] font-medium">
              <li>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="hover:text-[#2BFF5A] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="hover:text-[#2BFF5A] transition-colors cursor-pointer"
                >
                  Contact &amp; Feedback
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="hover:text-[#2BFF5A] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTerms}
                  className="hover:text-[#2BFF5A] transition-colors cursor-pointer"
                >
                  Terms of Use
                </button>
              </li>
            </ul>
          </div>

          {/* White Editorial Callout Card */}
          <div className="md:col-span-4 rounded-2xl bg-white border border-[#BFE3C8] p-5 shadow-[var(--shadow-card)] flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0B6B2A]">
                Directory Notice
              </div>
              <h4 className="text-sm font-extrabold text-[#0F2A18]">
                Quick links &amp; clean navigation
              </h4>
              <p className="text-xs text-[#4C6B58] leading-relaxed">
                This directory links to third-party mobile apps for adults 18+. Please verify local
                laws and play responsibly.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenContact}
              className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-lg btn-navy text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Suggest a Game</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#1FE04A]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-[#D7ECDD] text-center sm:text-left">
            © {CURRENT_YEAR} YonoHub. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#053B14]/70 hover:bg-[#1FE04A] text-white hover:text-[#053B14] border border-[#1FE04A]/45 hover:border-[#1FE04A] hover:shadow-[0_0_14px_rgba(31,224,74,0.45)] text-xs font-semibold transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

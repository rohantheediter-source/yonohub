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
    <footer className="w-full bg-[#EAF0F7] border-t border-[#CBD5E1] mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <BrandMark size="md" />
              <span className="text-lg font-extrabold tracking-tight text-[#182438]">
                Yono<span className="text-[#0D9488]">Hub</span>
              </span>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed max-w-xs">
              An editorial directory of free-to-play mobile games organized across arcade, card,
              board, and puzzle categories.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#B8E6E0] text-xs font-semibold text-[#0F766E]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>Gambling-Free Directory</span>
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#173B6C]">Browse</h4>
            <ul className="space-y-2 text-sm text-[#475569]">
              {CATEGORIES_LIST.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="hover:text-[#0D9488] font-medium transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#173B6C]">
              Directory
            </h4>
            <ul className="space-y-2 text-sm text-[#475569] font-medium">
              <li>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="hover:text-[#0D9488] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="hover:text-[#0D9488] transition-colors cursor-pointer"
                >
                  Contact &amp; Feedback
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="hover:text-[#0D9488] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTerms}
                  className="hover:text-[#0D9488] transition-colors cursor-pointer"
                >
                  Terms of Use
                </button>
              </li>
            </ul>
          </div>

          {/* White Editorial Callout Card */}
          <div className="md:col-span-4 rounded-2xl bg-white border border-[#DCE4EE] p-5 shadow-[var(--shadow-card)] flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                Editorial Standard
              </div>
              <h4 className="text-sm font-extrabold text-[#182438]">
                Only casual, non-gambling games
              </h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Betting, real-money wagering, and affiliate download links are excluded. Know a
                great casual title we should profile?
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
        <div className="pt-6 border-t border-[#CBD5E1] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-[#475569] text-center sm:text-left">
            © {CURRENT_YEAR} YonoHub. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#173B6C] text-[#173B6C] hover:text-white border border-[#DCE4EE] hover:border-[#173B6C] text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

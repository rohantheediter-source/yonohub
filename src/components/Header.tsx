import React, { useState } from 'react';
import { Search, Menu, X, Bookmark, ChevronRight, Plus } from 'lucide-react';
import { BrandMark } from './BrandMark';

export type NavSection = 'home' | 'games' | 'about' | 'contact' | 'privacy';

interface HeaderProps {
  activeSection: NavSection;
  savedCount: number;
  savedOnly: boolean;
  onNavigate: (section: NavSection) => void;
  onToggleSavedOnly: () => void;
  onOpenContactModal: () => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'games', label: 'Games' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
  { id: 'privacy', label: 'Privacy' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  savedCount,
  savedOnly,
  onNavigate,
  onToggleSavedOnly,
  onOpenContactModal,
  onOpenSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-r from-[#053B14] to-[#0B6B2A] border-b border-[#1FE04A]/35 shadow-[0_6px_22px_-8px_rgba(5,59,20,0.45)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand + Desktop Nav */}
          <div className="flex items-center gap-6 lg:gap-8">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="flex items-center gap-2.5 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FE04A] rounded-lg pr-1"
            >
              <BrandMark size="md" />
              <div className="flex flex-col text-left leading-none">
                <span className="text-[17px] font-extrabold tracking-tight text-white">
                  Yono<span className="text-[#2BFF5A]">Hub</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#BFE3C8] mt-0.5 hidden sm:block">
                  Game Directory
                </span>
              </div>
            </button>

            {/* Exact 5 Desktop Navigation Links */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center h-16 gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative h-full px-3.5 text-sm font-semibold transition-colors cursor-pointer flex items-center ${
                      isActive
                        ? 'text-[#2BFF5A]'
                        : 'text-white/90 hover:text-[#2BFF5A]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[2.5px] rounded-t bg-[#1FE04A] shadow-[0_0_8px_rgba(31,224,74,0.85)]" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search games"
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-[#053B14]/65 hover:bg-[#053B14] border border-[#1FE04A]/35 hover:border-[#1FE04A] text-white/90 hover:text-[#2BFF5A] text-xs font-medium transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#2BFF5A]" />
              <span className="hidden lg:inline pr-3">Search games...</span>
              <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold text-[#053B14] bg-[#1FE04A] rounded">
                /
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleSavedOnly}
              aria-label={`Saved games (${savedCount})`}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                savedOnly
                  ? 'bg-[#1FE04A] border-[#1FE04A] text-[#053B14] shadow-[0_0_12px_rgba(31,224,74,0.45)]'
                  : 'bg-[#053B14]/65 border-[#1FE04A]/35 text-white hover:border-[#1FE04A] hover:text-[#2BFF5A]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${savedOnly ? 'fill-current' : 'text-[#2BFF5A]'}`} />
              <span className="hidden sm:inline">Saved</span>
              <span
                className={`inline-flex items-center justify-center min-w-[1.2rem] h-4.5 px-1.5 rounded-full text-[11px] font-bold ${
                  savedOnly ? 'bg-[#053B14] text-[#2BFF5A]' : 'bg-[#1FE04A] text-[#053B14]'
                }`}
              >
                {savedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenContactModal}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg btn-navy border border-[#1FE04A]/45 text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Suggest Game</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg border border-[#1FE04A]/40 bg-[#053B14]/70 text-white hover:text-[#2BFF5A] hover:border-[#1FE04A] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#1FE04A]/30 bg-[#F2F7F3] shadow-lg animate-modal-in">
          <div className="px-4 py-4 space-y-3 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <button
              type="button"
              onClick={() => {
                onOpenSearch();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-[#BFE3C8] text-sm text-[#4C6B58]"
            >
              <span className="flex items-center gap-2">
                <Search className="w-4 h-4 text-[#0B6B2A]" />
                <span>Search games...</span>
              </span>
              <ChevronRight className="w-4 h-4 text-[#4C6B58]" />
            </button>

            <nav aria-label="Mobile navigation" className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#053B14] to-[#0B6B2A] text-[#2BFF5A] border-[#1FE04A] shadow-[0_0_12px_rgba(31,224,74,0.28)]'
                        : 'bg-white border-[#BFE3C8] text-[#0F2A18] hover:bg-[#E4F7E9]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      className={`w-4 h-4 ${isActive ? 'text-[#2BFF5A]' : 'text-[#4C6B58]'}`}
                    />
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => {
                onOpenContactModal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-white border border-[#BFE3C8] text-sm font-semibold text-[#0B6B2A] flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Suggest a Game</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

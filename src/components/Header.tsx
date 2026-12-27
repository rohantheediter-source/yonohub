import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Menu,
  X,
  ChevronDown,
  Bookmark,
  ChevronRight,
  Gamepad2,
  Flame,
  Sparkles,
  Spade,
  Puzzle,
  LayoutGrid,
  Plus,
} from 'lucide-react';
import type { GameCategory } from '../types/game';
import { CATEGORIES_LIST } from '../data/gamesData';
import { CATEGORY_THEMES } from '../utils/categoryTheme';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  currentCategory: GameCategory;
  savedCount: number;
  savedOnly: boolean;
  onSelectCategory: (category: GameCategory) => void;
  onToggleSavedOnly: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
  onOpenSearch: () => void;
  onScrollToGames: () => void;
  onResetHome: () => void;
}

function getCategoryIcon(category: GameCategory, className = 'w-4 h-4') {
  switch (category) {
    case 'Popular':
      return <Flame className={className} />;
    case 'New Releases':
      return <Sparkles className={className} />;
    case 'Card Games':
      return <Spade className={className} />;
    case 'Arcade':
      return <Gamepad2 className={className} />;
    case 'Board & Puzzle':
      return <Puzzle className={className} />;
    case 'All Games':
    default:
      return <LayoutGrid className={className} />;
  }
}

export const Header: React.FC<HeaderProps> = ({
  currentCategory,
  savedCount,
  savedOnly,
  onSelectCategory,
  onToggleSavedOnly,
  onOpenAbout,
  onOpenContact,
  onOpenSearch,
  onScrollToGames,
  onResetHome,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMobileAction = (action: () => void) => {
    action();
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#DCE4EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand + Left Divider */}
          <div className="flex items-center gap-6 lg:gap-8">
            <button
              type="button"
              onClick={onResetHome}
              className="flex items-center gap-2.5 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173B6C] rounded-lg pr-1"
            >
              <BrandMark size="md" />
              <div className="flex flex-col text-left leading-none">
                <span className="text-[17px] font-extrabold tracking-tight text-[#182438]">
                  Yono<span className="text-[#0D9488]">Hub</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#64748B] mt-0.5 hidden sm:block">
                  Game Directory
                </span>
              </div>
            </button>

            {/* Desktop Underline Navigation */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center h-16 gap-1">
              <button
                type="button"
                onClick={onResetHome}
                className="relative h-full px-3 text-sm font-semibold text-[#475569] hover:text-[#173B6C] transition-colors cursor-pointer"
              >
                Home
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectCategory('All Games');
                  onScrollToGames();
                }}
                className={`relative h-full px-3 text-sm font-semibold transition-colors cursor-pointer flex items-center ${
                  currentCategory === 'All Games' && !savedOnly
                    ? 'text-[#173B6C]'
                    : 'text-[#475569] hover:text-[#173B6C]'
                }`}
              >
                <span>Catalog</span>
                {currentCategory === 'All Games' && !savedOnly && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-t bg-[#0D9488]" />
                )}
              </button>

              {/* Categories Dropdown */}
              <div ref={dropdownRef} className="relative h-full flex items-center">
                <button
                  type="button"
                  onClick={() => setCategoriesOpen((prev) => !prev)}
                  aria-expanded={categoriesOpen}
                  className={`flex items-center gap-1 h-full px-3 text-sm font-semibold transition-colors cursor-pointer ${
                    categoriesOpen
                      ? 'text-[#173B6C]'
                      : 'text-[#475569] hover:text-[#173B6C]'
                  }`}
                >
                  <span>Categories</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 ${categoriesOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {categoriesOpen && (
                  <div className="absolute top-full left-0 mt-1.5 w-64 rounded-xl bg-white border border-[#DCE4EE] shadow-[var(--shadow-elevated)] p-2 z-30 animate-modal-in">
                    <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      Browse Genres
                    </div>
                    <div className="space-y-0.5">
                      {CATEGORIES_LIST.map((cat) => {
                        const theme = CATEGORY_THEMES[cat];
                        const active = currentCategory === cat && !savedOnly;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => {
                              onSelectCategory(cat);
                              setCategoriesOpen(false);
                              onScrollToGames();
                            }}
                            className={`flex items-center gap-2.5 w-full px-2.5 py-2 text-sm rounded-lg text-left transition-colors cursor-pointer ${
                              active
                                ? `${theme.surfaceBg} text-[#173B6C] font-bold`
                                : 'text-[#475569] hover:bg-[#F4F6FA] hover:text-[#182438]'
                            }`}
                          >
                            <span
                              className={`w-7 h-7 rounded-lg ${theme.iconBg} ${theme.iconText} flex items-center justify-center flex-shrink-0`}
                            >
                              {getCategoryIcon(cat, 'w-3.5 h-3.5')}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="leading-tight truncate">{cat}</div>
                              <div className="text-[11px] font-normal text-[#64748B] truncate">
                                {theme.subtitle}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onOpenAbout}
                className="relative h-full px-3 text-sm font-semibold text-[#475569] hover:text-[#173B6C] transition-colors cursor-pointer"
              >
                About
              </button>
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search games"
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F4F6FA] hover:bg-[#EAF0F7] border border-[#DCE4EE] text-[#475569] hover:text-[#182438] text-xs font-medium transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#173B6C]" />
              <span className="hidden lg:inline pr-3">Search catalog...</span>
              <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold text-[#475569] bg-white border border-[#DCE4EE] rounded">
                /
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => {
                onToggleSavedOnly();
                onScrollToGames();
              }}
              aria-label={`Saved games (${savedCount})`}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                savedOnly
                  ? 'bg-[#0D9488] border-[#0D9488] text-white'
                  : 'bg-white border-[#DCE4EE] text-[#182438] hover:bg-[#F4F6FA]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${savedOnly ? 'fill-current' : 'text-[#0D9488]'}`} />
              <span className="hidden sm:inline">Saved</span>
              <span
                className={`inline-flex items-center justify-center min-w-[1.2rem] h-4.5 px-1.5 rounded-full text-[11px] font-bold ${
                  savedOnly ? 'bg-white/20 text-white' : 'bg-[#FEF3C7] text-[#92400E]'
                }`}
              >
                {savedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg btn-navy text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Suggest Game</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg border border-[#DCE4EE] bg-white text-[#182438] hover:bg-[#F4F6FA] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DCE4EE] bg-[#F4F6FA] shadow-lg animate-modal-in">
          <div className="px-4 py-4 space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <button
              type="button"
              onClick={() => handleMobileAction(onOpenSearch)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-[#DCE4EE] text-sm text-[#475569]"
            >
              <span className="flex items-center gap-2">
                <Search className="w-4 h-4 text-[#173B6C]" />
                <span>Search catalog...</span>
              </span>
              <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleMobileAction(onResetHome)}
                className="py-2.5 px-3 rounded-xl btn-navy text-sm font-semibold text-center"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleMobileAction(onOpenAbout)}
                className="py-2.5 px-3 rounded-xl bg-white border border-[#DCE4EE] text-sm font-semibold text-[#182438] text-center"
              >
                About Us
              </button>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] px-1">
                Categories
              </div>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES_LIST.map((cat) => {
                  const theme = CATEGORY_THEMES[cat];
                  const active = currentCategory === cat && !savedOnly;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() =>
                        handleMobileAction(() => {
                          onSelectCategory(cat);
                          onScrollToGames();
                        })
                      }
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-left border transition-colors ${
                        active
                          ? theme.activeClass
                          : `${theme.surfaceBg} ${theme.surfaceBorder} text-[#182438]`
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 ${
                          active ? theme.activeIconClass : `${theme.iconBg} ${theme.iconText}`
                        }`}
                      >
                        {getCategoryIcon(cat, 'w-3.5 h-3.5')}
                      </span>
                      <span className="truncate">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleMobileAction(onOpenContact)}
              className="w-full py-2.5 rounded-xl bg-white border border-[#DCE4EE] text-sm font-semibold text-[#173B6C] flex items-center justify-center gap-1.5"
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

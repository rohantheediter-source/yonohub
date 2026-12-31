import React, { useEffect, useRef } from 'react';
import {
  Search,
  X,
  SlidersHorizontal,
  RotateCcw,
  Award,
  Bookmark,
} from 'lucide-react';
import type { GameCategory, FilterState, SortOption } from '../types/game';
import { CATEGORIES_LIST } from '../data/gamesData';

interface CategoryFiltersProps {
  filters: FilterState;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearSearch: () => void;
  onSelectCategory: (category: GameCategory) => void;
  onUpdateFilters: (updates: Partial<FilterState>) => void;
  onResetFilters: () => void;
  categoryCounts: Record<GameCategory, number>;
  savedCount: number;
  hasActiveFilters: boolean;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

export const CategoryFilters: React.FC<CategoryFiltersProps> = ({
  filters,
  searchQuery,
  onSearchChange,
  onClearSearch,
  onSelectCategory,
  onUpdateFilters,
  onResetFilters,
  categoryCounts,
  savedCount,
  hasActiveFilters,
  searchInputRef,
}) => {
  const internalRef = useRef<HTMLInputElement>(null);
  const inputRef = searchInputRef ?? internalRef;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';

      if (
        (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) &&
        !isTypingField
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        if (searchQuery) onClearSearch();
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputRef, searchQuery, onClearSearch]);

  return (
    <section
      aria-label="Search and filter games"
      className="p-3 sm:p-3.5 rounded-xl bg-white border border-[#BFE3C8] shadow-[var(--shadow-card)] space-y-3"
    >
      {/* Row 1: Horizontally scrollable Category Chips + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        <nav
          aria-label="Game categories"
          className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-0.5 lg:pb-0 flex-1 min-w-0"
        >
          {CATEGORIES_LIST.map((category) => {
            const isSelected = filters.category === category && !filters.savedOnly;
            const count = categoryCounts[category];

            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer select-none whitespace-nowrap ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#053B14] to-[#0B6B2A] text-white border-[#1FE04A] shadow-[0_4px_12px_-4px_rgba(11,107,42,0.4),0_0_10px_rgba(31,224,74,0.28)]'
                    : 'bg-[#F2F7F3] text-[#0F2A18] border-[#BFE3C8] hover:bg-[#E4F7E9] hover:border-[#1FE04A]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`inline-flex items-center justify-center min-w-[1.2rem] h-4.5 px-1.5 rounded-full text-[10px] font-extrabold ${
                    isSelected
                      ? 'bg-[#1FE04A] text-[#053B14]'
                      : 'bg-white text-[#053B14] border border-[#BFE3C8]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Working Search Input */}
        <div className="relative w-full lg:w-72 flex-shrink-0">
          <Search className="w-4 h-4 text-[#0B6B2A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search games..."
            aria-label="Search games"
            className="w-full pl-9 pr-8 py-1.5 rounded-lg bg-[#F2F7F3] border border-[#BFE3C8] text-sm text-[#0F2A18] placeholder-[#4C6B58] focus:outline-none focus:bg-white focus:border-[#0B6B2A] focus:ring-2 focus:ring-[#1FE04A]/35 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={onClearSearch}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#4C6B58] hover:text-[#053B14] hover:bg-[#E4F7E9] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Top Picks, Saved, Reset + Sort By */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2.5 border-t border-[#DCEEE0]">
        <div className="flex items-center flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onUpdateFilters({ editorsChoiceOnly: !filters.editorsChoiceOnly })}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
              filters.editorsChoiceOnly
                ? 'bg-[#1FE04A] text-[#053B14] border-[#16B83C] shadow-[0_0_12px_rgba(31,224,74,0.35)]'
                : 'bg-[#F2F7F3] text-[#0F2A18] border-[#BFE3C8] hover:bg-[#E4F7E9] hover:border-[#1FE04A]'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Top Picks</span>
          </button>

          <button
            type="button"
            onClick={() => onUpdateFilters({ savedOnly: !filters.savedOnly })}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
              filters.savedOnly
                ? 'bg-gradient-to-r from-[#053B14] to-[#0B6B2A] text-white border-[#1FE04A]'
                : 'bg-[#F2F7F3] text-[#0F2A18] border-[#BFE3C8] hover:bg-[#E4F7E9] hover:border-[#1FE04A]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${filters.savedOnly ? 'fill-current text-[#2BFF5A]' : ''}`} />
            <span>Saved ({savedCount})</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-[#0B6B2A] hover:bg-[#E4F7E9] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Sort Control */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#4C6B58] flex-shrink-0" />
          <label htmlFor="sort-games" className="text-xs font-semibold text-[#4C6B58] whitespace-nowrap">
            Sort by
          </label>
          <select
            id="sort-games"
            value={filters.sortBy}
            onChange={(e) => onUpdateFilters({ sortBy: e.target.value as SortOption })}
            className="px-3 py-1.5 text-xs font-semibold text-[#0F2A18] bg-[#F2F7F3] border border-[#BFE3C8] rounded-lg focus:outline-none focus:border-[#0B6B2A] focus:ring-2 focus:ring-[#1FE04A]/30 cursor-pointer"
          >
            <option value="popular">Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest Updated</option>
            <option value="name">Name (A–Z)</option>
            <option value="size">Smallest Size</option>
          </select>
        </div>
      </div>
    </section>
  );
};

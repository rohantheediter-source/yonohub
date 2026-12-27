import React from 'react';
import {
  SlidersHorizontal,
  RotateCcw,
  WifiOff,
  Award,
  Bookmark,
  Gamepad2,
  Flame,
  Sparkles,
  Spade,
  Puzzle,
  LayoutGrid,
} from 'lucide-react';
import type { GameCategory, FilterState, SortOption } from '../types/game';
import { CATEGORIES_LIST } from '../data/gamesData';
import { CATEGORY_THEMES } from '../utils/categoryTheme';

interface CategoryFiltersProps {
  filters: FilterState;
  onSelectCategory: (category: GameCategory) => void;
  onUpdateFilters: (updates: Partial<FilterState>) => void;
  onResetFilters: () => void;
  categoryCounts: Record<GameCategory, number>;
  savedCount: number;
  hasActiveFilters: boolean;
}

function renderCategoryIcon(category: GameCategory) {
  switch (category) {
    case 'Popular':
      return <Flame className="w-4 h-4" />;
    case 'New Releases':
      return <Sparkles className="w-4 h-4" />;
    case 'Card Games':
      return <Spade className="w-4 h-4" />;
    case 'Arcade':
      return <Gamepad2 className="w-4 h-4" />;
    case 'Board & Puzzle':
      return <Puzzle className="w-4 h-4" />;
    case 'All Games':
    default:
      return <LayoutGrid className="w-4 h-4" />;
  }
}

export const CategoryFilters: React.FC<CategoryFiltersProps> = ({
  filters,
  onSelectCategory,
  onUpdateFilters,
  onResetFilters,
  categoryCounts,
  savedCount,
  hasActiveFilters,
}) => {
  return (
    <section aria-label="Browse categories" className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-[#182438] tracking-tight">
            Explore Categories
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
            Choose a collection to filter the directory
          </p>
        </div>
        <span className="text-xs font-semibold text-[#173B6C] bg-[#EBF1F8] border border-[#CFDCEB] px-2.5 py-1 rounded-full">
          {CATEGORIES_LIST.length} collections
        </span>
      </div>

      {/* Subtle Colored Category Cards */}
      <nav aria-label="Game categories">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CATEGORIES_LIST.map((category) => {
            const isSelected = filters.category === category && !filters.savedOnly;
            const count = categoryCounts[category];
            const theme = CATEGORY_THEMES[category];

            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`cat-card flex flex-col items-start gap-2.5 p-3.5 rounded-xl border text-left cursor-pointer select-none ${
                  isSelected
                    ? theme.activeClass
                    : `${theme.surfaceBg} ${theme.surfaceBorder} ${theme.hoverBorder} text-[#182438]`
                }`}
              >
                <div className="w-full flex items-center justify-between">
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      isSelected ? theme.activeIconClass : `${theme.iconBg} ${theme.iconText}`
                    }`}
                  >
                    {renderCategoryIcon(category)}
                  </span>
                  <span
                    className={`text-xs font-extrabold px-2 py-0.5 rounded-md ${
                      isSelected ? 'bg-white/15 text-white' : 'bg-white/80 text-[#182438]'
                    }`}
                  >
                    {count}
                  </span>
                </div>
                <div className="min-w-0 w-full">
                  <div className="text-xs sm:text-sm font-bold leading-tight truncate">
                    {category}
                  </div>
                  <div
                    className={`text-[11px] mt-0.5 truncate ${
                      isSelected ? 'text-white/80' : 'text-[#475569]'
                    }`}
                  >
                    {theme.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Clean Filter & Sort Toolbar Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-white border border-[#DCE4EE] shadow-[var(--shadow-card)]">
        <div className="flex items-center flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onUpdateFilters({ offlineOnly: !filters.offlineOnly })}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              filters.offlineOnly
                ? 'bg-[#0D9488] text-white border-[#0D9488]'
                : 'bg-[#F4F6FA] text-[#182438] border-[#DCE4EE] hover:bg-[#E6F6F4] hover:border-[#B8E6E0] hover:text-[#0F766E]'
            }`}
          >
            <WifiOff className="w-3.5 h-3.5" />
            <span>Offline Ready</span>
          </button>

          <button
            type="button"
            onClick={() => onUpdateFilters({ editorsChoiceOnly: !filters.editorsChoiceOnly })}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              filters.editorsChoiceOnly
                ? 'bg-[#F59E0B] text-[#182438] border-[#F59E0B]'
                : 'bg-[#F4F6FA] text-[#182438] border-[#DCE4EE] hover:bg-[#FEF6E6] hover:border-[#F5DFB0] hover:text-[#92400E]'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Editors&apos; Pick</span>
          </button>

          <button
            type="button"
            onClick={() => onUpdateFilters({ savedOnly: !filters.savedOnly })}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              filters.savedOnly
                ? 'bg-[#173B6C] text-white border-[#173B6C]'
                : 'bg-[#F4F6FA] text-[#182438] border-[#DCE4EE] hover:bg-[#EBF1F8] hover:border-[#CFDCEB] hover:text-[#173B6C]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${filters.savedOnly ? 'fill-current' : ''}`} />
            <span>Saved ({savedCount})</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#0D9488] hover:bg-[#E6F6F4] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Sort Control */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#64748B] flex-shrink-0" />
          <label htmlFor="sort-games" className="text-xs font-semibold text-[#475569] whitespace-nowrap">
            Sort by
          </label>
          <select
            id="sort-games"
            value={filters.sortBy}
            onChange={(e) => onUpdateFilters({ sortBy: e.target.value as SortOption })}
            className="px-3 py-1.5 text-xs font-semibold text-[#182438] bg-[#F4F6FA] border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#173B6C] focus:ring-2 focus:ring-[#173B6C]/15 cursor-pointer"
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

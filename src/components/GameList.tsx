import React, { useState } from 'react';
import { SearchX, RotateCcw, Rows3, LayoutGrid } from 'lucide-react';
import type { Game } from '../types/game';
import { GameCard } from './GameCard';

interface GameListProps {
  games: Game[];
  savedIds: Set<string>;
  onSelectGame: (game: Game) => void;
  onToggleSave: (game: Game) => void;
  onResetFilters: () => void;
  currentCategoryTitle: string;
}

export const GameList: React.FC<GameListProps> = ({
  games,
  savedIds,
  onSelectGame,
  onToggleSave,
  onResetFilters,
  currentCategoryTitle,
}) => {
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  return (
    <section id="games-section" className="w-full space-y-5 scroll-mt-20">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#DCE4EE]">
        <div className="flex items-center gap-2.5 flex-wrap min-w-0">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#182438] tracking-tight truncate">
            {currentCategoryTitle}
          </h2>
          <span className="px-2.5 py-0.5 rounded-full bg-[#EBF1F8] border border-[#CFDCEB] text-[#173B6C] text-xs font-bold flex-shrink-0">
            {games.length} {games.length === 1 ? 'title' : 'titles'}
          </span>
        </div>

        {/* View Switcher */}
        <div
          role="group"
          aria-label="Layout view"
          className="inline-flex items-center gap-0.5 bg-white border border-[#DCE4EE] p-1 rounded-lg flex-shrink-0 shadow-xs"
        >
          <button
            type="button"
            onClick={() => setLayout('grid')}
            aria-label="Grid view"
            aria-pressed={layout === 'grid'}
            className={`p-1.5 rounded-md transition-colors cursor-pointer ${
              layout === 'grid'
                ? 'bg-[#173B6C] text-white'
                : 'text-[#64748B] hover:text-[#182438] hover:bg-[#F4F6FA]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setLayout('list')}
            aria-label="List view"
            aria-pressed={layout === 'list'}
            className={`p-1.5 rounded-md transition-colors cursor-pointer ${
              layout === 'list'
                ? 'bg-[#173B6C] text-white'
                : 'text-[#64748B] hover:text-[#182438] hover:bg-[#F4F6FA]'
            }`}
          >
            <Rows3 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Empty State */}
      {games.length === 0 ? (
        <div className="w-full py-14 px-6 text-center rounded-2xl bg-white border border-[#DCE4EE] shadow-[var(--shadow-card)] flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-xl bg-[#EBF1F8] text-[#173B6C] flex items-center justify-center mb-4">
            <SearchX className="w-6 h-6" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-[#182438] mb-1.5">
            No matching games found
          </h3>
          <p className="text-sm text-[#64748B] max-w-md mx-auto mb-5">
            Try a different keyword, choose another category above, or clear your active filters.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg btn-navy text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : layout === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {games.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              layout="grid"
              isSaved={savedIds.has(game.id)}
              onSelect={onSelectGame}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {games.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              layout="list"
              isSaved={savedIds.has(game.id)}
              onSelect={onSelectGame}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}
    </section>
  );
};

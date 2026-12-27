import React from 'react';
import { Star, HardDrive, Bookmark, ArrowRight, WifiOff, Award } from 'lucide-react';
import type { Game } from '../types/game';
import { getGameTheme } from '../utils/categoryTheme';
import { GameImage } from './GameImage';

interface GameCardProps {
  game: Game;
  layout?: 'grid' | 'list';
  isSaved?: boolean;
  onSelect: (game: Game) => void;
  onToggleSave: (game: Game) => void;
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  layout = 'grid',
  isSaved = false,
  onSelect,
  onToggleSave,
}) => {
  const theme = getGameTheme(game.category);

  if (layout === 'list') {
    return (
      <article
        data-testid="game-card"
        onClick={() => onSelect(game)}
        className="pro-card group flex flex-row items-center gap-3.5 sm:gap-4 p-4 rounded-xl bg-white border border-[#DCE4EE] hover:border-[#0D9488]/60 cursor-pointer"
      >
        <GameImage category={game.category} size="md" />

        <div className="flex-1 min-w-0">
          <div className="flex items-center flex-wrap gap-2 mb-0.5">
            <h3 className="text-sm sm:text-base font-bold text-[#182438] group-hover:text-[#173B6C] transition-colors truncate">
              {game.title}
            </h3>
            <span
              className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${theme.badgeClass}`}
            >
              {game.category}
            </span>
            {game.isEditorsChoice && (
              <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#92400E] text-[11px] font-semibold">
                <Award className="w-3 h-3 text-[#D97706]" />
                Pick
              </span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-[#475569] line-clamp-1 mb-1">
            {game.shortDescription}
          </p>

          <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-xs text-[#64748B]">
            <span className="font-medium text-[#475569]">{game.developer}</span>
            <span className="text-[#CBD5E1]">·</span>
            <span className="inline-flex items-center gap-1 font-bold text-[#182438]">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              {game.rating.toFixed(1)}
            </span>
            <span className="inline-flex items-center gap-1">
              <HardDrive className="w-3.5 h-3.5 text-[#0D9488]" />
              {game.fileSize}
            </span>
            <span className="hidden sm:inline">{game.version}</span>
            {game.isOffline && (
              <span className="hidden lg:inline-flex items-center gap-1 text-[#0F766E] font-medium">
                <WifiOff className="w-3 h-3" />
                Offline
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(game);
            }}
            aria-label={isSaved ? `Remove ${game.title} from saved` : `Save ${game.title}`}
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#FEF3C7] border-[#F5DFB0] text-[#B45309]'
                : 'bg-[#F4F6FA] border-[#DCE4EE] text-[#64748B] hover:text-[#173B6C] hover:border-[#173B6C]/40'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(game);
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg btn-navy text-xs font-semibold cursor-pointer"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article
      data-testid="game-card"
      onClick={() => onSelect(game)}
      className="pro-card group flex flex-col p-5 rounded-2xl bg-white border border-[#DCE4EE] hover:border-[#0D9488]/60 cursor-pointer h-full"
    >
      {/* Top Row: Icon + Rating Pill */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <GameImage category={game.category} size="md" />
          <div className="min-w-0">
            <h3 className="text-[15px] sm:text-base font-bold text-[#182438] group-hover:text-[#173B6C] transition-colors truncate leading-snug">
              {game.title}
            </h3>
            <p className="text-xs font-medium text-[#64748B] truncate mt-0.5">{game.developer}</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FEF6E6] border border-[#F5DFB0] text-xs font-bold text-[#92400E] flex-shrink-0">
          <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
          {game.rating.toFixed(1)}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-[#475569] leading-relaxed line-clamp-2 mb-4 flex-1">
        {game.shortDescription}
      </p>

      {/* Meta Row */}
      <div className="flex items-center flex-wrap gap-2 pb-4 border-b border-[#E8EEF5] text-xs text-[#475569]">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-md border font-semibold ${theme.badgeClass}`}
        >
          {game.category}
        </span>

        {game.isEditorsChoice && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#92400E] font-semibold">
            <Award className="w-3 h-3 text-[#D97706]" />
            Pick
          </span>
        )}

        {game.isNew && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#E6F6F4] text-[#0F766E] font-semibold">
            New
          </span>
        )}

        {game.isOffline && (
          <span className="inline-flex items-center gap-1 text-[#64748B] font-medium ml-auto">
            <WifiOff className="w-3 h-3 text-[#0D9488]" />
            Offline
          </span>
        )}
      </div>

      {/* Footer: Specs & Actions */}
      <div className="pt-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 text-xs font-medium text-[#64748B]">
          <span className="inline-flex items-center gap-1">
            <HardDrive className="w-3.5 h-3.5 text-[#173B6C]" />
            {game.fileSize}
          </span>
          <span className="text-[#CBD5E1]">·</span>
          <span>{game.version}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(game);
            }}
            aria-label={isSaved ? `Remove ${game.title} from saved` : `Save ${game.title}`}
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#FEF3C7] border-[#F5DFB0] text-[#B45309]'
                : 'bg-[#F4F6FA] border-[#DCE4EE] text-[#64748B] hover:text-[#173B6C] hover:border-[#173B6C]/40'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(game);
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#173B6C] group-hover:bg-[#0D9488] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};

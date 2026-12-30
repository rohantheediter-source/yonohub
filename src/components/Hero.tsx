import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Star,
  Layers,
  Award,
  Download,
  Gamepad2,
} from 'lucide-react';
import type { Game } from '../types/game';
import { GameImage } from './GameImage';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearSearch: () => void;
  games: Game[];
  onSelectGame: (game: Game) => void;
  onScrollToGames: () => void;
  totalGamesCount: number;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

const POPULAR_SEARCHES = ['Diwa', 'Rummy', 'Jaiho', 'Yono', 'Slots'];

export const Hero: React.FC<HeroProps> = ({
  searchQuery,
  onSearchChange,
  onClearSearch,
  games,
  onSelectGame,
  onScrollToGames,
  totalGamesCount,
  searchInputRef,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const internalRef = useRef<HTMLInputElement>(null);
  const inputRef = searchInputRef ?? internalRef;
  const containerRef = useRef<HTMLDivElement>(null);

  const avgRating =
    games.length > 0
      ? (games.reduce((sum, g) => sum + g.rating, 0) / games.length).toFixed(1)
      : '0.0';

  const topPick = games.find((g) => g.isEditorsChoice && g.icon) ?? games[0];

  const suggestions =
    searchQuery.trim().length > 0
      ? games
          .filter((g) => {
            const q = searchQuery.trim().toLowerCase();
            return (
              g.title.toLowerCase().includes(q) ||
              g.category.toLowerCase().includes(q) ||
              g.developer.toLowerCase().includes(q) ||
              g.tags.some((t) => t.toLowerCase().includes(q))
            );
          })
          .slice(0, 6)
      : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
        setIsFocused(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputRef, searchQuery, onClearSearch]);

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#0F2A4E] via-[#173B6C] to-[#0D9488] text-white border-b border-[#0F2A4E]/20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-mesh" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-64 rounded-full bg-[#0D9488]/25 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading + Search Bar */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 border border-white/20 text-[11px] font-bold uppercase tracking-[0.08em] text-[#E6F6F4]">
              <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
              <span>YonoHub Mobile Game Directory</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.1] text-white">
              Browse &amp; download all your favorite mobile games
            </h1>

            <p className="text-sm sm:text-base text-[#D7E4F3] max-w-xl leading-relaxed">
              Explore Diwa, Rummy, Jaiho, Yono, and Spin collections in one fast, organized
              catalog with direct links and instant search.
            </p>

            {/* Elevated Search Bar */}
            <div ref={containerRef} className="relative max-w-xl pt-1">
              <div
                className={`flex items-center w-full rounded-xl bg-white p-1.5 pl-4 shadow-xl shadow-[#0F2A4E]/25 transition-all ${
                  isFocused ? 'ring-3 ring-[#F59E0B]/70' : 'ring-1 ring-white/20'
                }`}
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-[#173B6C] flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  placeholder="Search games by name, series, or category..."
                  aria-label="Search games"
                  className="w-full bg-transparent text-sm sm:text-[15px] text-[#182438] placeholder-[#64748B] focus:outline-none py-2"
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={onClearSearch}
                    aria-label="Clear search query"
                    className="p-1.5 rounded-lg text-[#64748B] hover:text-[#182438] hover:bg-[#F4F6FA] transition-colors cursor-pointer mr-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setIsFocused(false);
                    onScrollToGames();
                  }}
                  className="flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg btn-navy text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  <span>Search</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Search Suggestions Dropdown */}
              {isFocused && searchQuery.trim().length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 rounded-xl bg-white border border-[#DCE4EE] shadow-[var(--shadow-elevated)] z-30 overflow-hidden animate-modal-in">
                  <div className="px-4 py-2 text-[11px] font-bold text-[#64748B] uppercase tracking-wider bg-[#F4F6FA] border-b border-[#DCE4EE]">
                    Matching Games ({suggestions.length})
                  </div>

                  {suggestions.length > 0 ? (
                    <ul className="divide-y divide-[#E8EEF5]">
                      {suggestions.map((game) => (
                        <li key={game.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectGame(game);
                              setIsFocused(false);
                            }}
                            className="w-full flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F4F6FA] transition-colors text-left cursor-pointer group"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <GameImage
                                src={game.icon}
                                alt={game.title}
                                category={game.category}
                                size="sm"
                              />
                              <div className="min-w-0">
                                <div className="text-sm font-bold text-[#182438] group-hover:text-[#173B6C] truncate">
                                  {game.title}
                                </div>
                                <div className="text-xs text-[#64748B] truncate">
                                  {game.category} · {game.fileSize} · {game.version}
                                </div>
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] flex-shrink-0">
                              View
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="px-4 py-6 text-center text-sm text-[#64748B]">
                      No matches for{' '}
                      <span className="font-semibold text-[#182438]">&ldquo;{searchQuery}&rdquo;</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Popular Search Links */}
            <div className="flex items-center flex-wrap gap-x-2 gap-y-2 text-xs">
              <span className="text-[#CBD8E8] font-medium mr-1">Popular:</span>
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    onSearchChange(term);
                    onScrollToGames();
                  }}
                  className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Snapshot 2x2 Panel + Featured Pick */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
                <Layers className="w-4 h-4 text-[#F59E0B] mb-2" />
                <div className="text-2xl font-extrabold text-white leading-none">
                  {totalGamesCount}
                </div>
                <div className="text-xs text-[#D7E4F3] mt-1 font-medium">Total Games</div>
              </div>

              <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
                <Gamepad2 className="w-4 h-4 text-[#5EEAD4] mb-2" />
                <div className="text-2xl font-extrabold text-white leading-none">3</div>
                <div className="text-xs text-[#D7E4F3] mt-1 font-medium">Main Categories</div>
              </div>

              <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
                <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B] mb-2" />
                <div className="text-2xl font-extrabold text-white leading-none">{avgRating}</div>
                <div className="text-xs text-[#D7E4F3] mt-1 font-medium">Average Rating</div>
              </div>

              <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
                <Download className="w-4 h-4 text-[#5EEAD4] mb-2" />
                <div className="text-2xl font-extrabold text-white leading-none">
                  {totalGamesCount}
                </div>
                <div className="text-xs text-[#D7E4F3] mt-1 font-medium">Direct Links</div>
              </div>
            </div>

            {topPick && (
              <button
                type="button"
                onClick={() => onSelectGame(topPick)}
                className="group w-full text-left rounded-xl bg-white p-4 shadow-xl shadow-[#0F2A4E]/25 border border-white/40 hover:border-[#F59E0B] transition-all cursor-pointer flex items-center gap-3.5"
              >
                <GameImage
                  src={topPick.icon}
                  alt={topPick.title}
                  category={topPick.category}
                  size="md"
                />
                <div className="flex-1 min-w-0">
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#B45309] mb-0.5">
                    <Award className="w-3 h-3 text-[#F59E0B]" />
                    <span>Featured Pick</span>
                  </div>
                  <div className="text-sm font-extrabold text-[#182438] group-hover:text-[#173B6C] truncate">
                    {topPick.title}
                  </div>
                  <div className="text-xs text-[#64748B] truncate mt-0.5">
                    {topPick.category} · {topPick.fileSize}
                  </div>
                </div>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F4F6FA] group-hover:bg-[#173B6C] text-[#173B6C] group-hover:text-white transition-colors flex-shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

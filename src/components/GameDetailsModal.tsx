import React, { useState, useEffect } from 'react';
import {
  X,
  Star,
  Calendar,
  HardDrive,
  Cpu,
  Smartphone,
  Share2,
  CheckCircle2,
  ArrowLeft,
  Bookmark,
  WifiOff,
  Users,
  ShieldCheck,
  Award,
} from 'lucide-react';
import type { Game } from '../types/game';
import { getGameTheme } from '../utils/categoryTheme';
import { GameImage } from './GameImage';
import { GameCard } from './GameCard';

interface GameDetailsModalProps {
  game: Game | null;
  isSaved: boolean;
  savedIds: Set<string>;
  onClose: () => void;
  onToggleSave: (game: Game) => void;
  allGames: Game[];
  onSelectGame: (game: Game) => void;
  onShowToast: (message: string) => void;
}

export const GameDetailsModal: React.FC<GameDetailsModalProps> = ({
  game,
  isSaved,
  savedIds,
  onClose,
  onToggleSave,
  allGames,
  onSelectGame,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'about' | 'features' | 'changelog'>('about');

  useEffect(() => {
    if (game) {
      document.title = `${game.title} | YonoHub`;

      let script = document.getElementById('game-jsonld') as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = 'game-jsonld';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: game.title,
        operatingSystem: 'Android',
        applicationCategory: 'GameApplication',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: game.rating,
          ratingCount: parseInt(game.reviewCount.replace(/[^0-9]/g, ''), 10) * 1000 || 1000,
        },
        description: game.shortDescription,
      });
    } else {
      document.title = 'YonoHub — Casual Mobile Games Directory';
      const script = document.getElementById('game-jsonld');
      if (script) script.remove();
    }

    return () => {
      const script = document.getElementById('game-jsonld');
      if (script) script.remove();
    };
  }, [game]);

  useEffect(() => {
    if (!game) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [game, onClose]);

  if (!game) return null;

  const theme = getGameTheme(game.category);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      onShowToast('Game link copied to clipboard.');
    } catch {
      onShowToast('Unable to copy link in this browser.');
    }
  };

  const relatedGames = allGames
    .filter((g) => g.id !== game.id && (g.category === game.category || g.isPopular))
    .slice(0, 4);

  const formatDate = (iso: string) => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-game-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#0F2342]/45 backdrop-blur-xs"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div
        data-testid="game-details-modal"
        className="relative w-full max-w-3xl bg-[#F4F6FA] border border-[#DCE4EE] rounded-2xl shadow-[var(--shadow-elevated)] overflow-hidden z-10 flex flex-col max-h-[90vh] animate-modal-in"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-white border-b border-[#DCE4EE] flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#475569] hover:text-[#173B6C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Catalog</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleSave(game)}
              aria-label={isSaved ? 'Remove from saved' : 'Save game'}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#FEF3C7] border-[#F5DFB0] text-[#B45309]'
                  : 'bg-[#F4F6FA] border-[#DCE4EE] text-[#64748B] hover:text-[#173B6C]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share game link"
              className="p-2 rounded-lg bg-[#F4F6FA] border border-[#DCE4EE] text-[#64748B] hover:text-[#173B6C] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-lg bg-[#F4F6FA] border border-[#DCE4EE] text-[#64748B] hover:text-[#182438] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Header Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#DCE4EE] shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              <GameImage category={game.category} size="lg" />
              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center flex-wrap gap-2">
                  <h2
                    id="modal-game-title"
                    data-testid="modal-game-title"
                    className="text-xl sm:text-2xl font-extrabold text-[#182438] tracking-tight"
                  >
                    {game.title}
                  </h2>
                  {game.isEditorsChoice && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#92400E] text-[11px] font-bold">
                      <Award className="w-3 h-3 text-[#D97706]" />
                      Editors&apos; Pick
                    </span>
                  )}
                </div>

                <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs sm:text-sm text-[#475569]">
                  <span className="font-bold text-[#182438]">{game.developer}</span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${theme.badgeClass}`}>
                    {game.category}
                  </span>
                  {game.subCategory && (
                    <>
                      <span className="text-[#CBD5E1]">·</span>
                      <span>{game.subCategory}</span>
                    </>
                  )}
                </div>

                <div className="flex items-center flex-wrap gap-3 pt-0.5 text-xs">
                  <span className="inline-flex items-center gap-1 font-bold text-[#182438]">
                    <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                    {game.rating.toFixed(1)}
                    <span className="text-[#64748B] font-normal">({game.reviewCount} reviews)</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#475569]">
                    <Users className="w-3.5 h-3.5 text-[#173B6C]" />
                    {game.players}
                  </span>
                  {game.isOffline && (
                    <span className="inline-flex items-center gap-1 text-[#0F766E] font-medium">
                      <WifiOff className="w-3.5 h-3.5" />
                      Offline Ready
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex sm:flex-col gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => onToggleSave(game)}
                className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-[#0D9488] hover:bg-[#0F766E] text-white'
                    : 'btn-navy'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                <span>{isSaved ? 'Saved' : 'Save Game'}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#F4F6FA] hover:bg-[#EAF0F7] border border-[#DCE4EE] text-[#182438] text-sm font-semibold transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-[#173B6C]" />
                <span>Copy Link</span>
              </button>
            </div>
          </div>

          {/* Specs Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-white border border-[#DCE4EE] flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#EBF1F8] text-[#173B6C] flex items-center justify-center flex-shrink-0">
                <Cpu className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#64748B]">Version</div>
                <div className="text-sm font-bold text-[#182438] truncate">{game.version}</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#DCE4EE] flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#E6F6F4] text-[#0D9488] flex items-center justify-center flex-shrink-0">
                <HardDrive className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#64748B]">App Size</div>
                <div className="text-sm font-bold text-[#182438] truncate">{game.fileSize}</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#DCE4EE] flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#EBF1F8] text-[#173B6C] flex items-center justify-center flex-shrink-0">
                <Smartphone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#64748B]">Requires</div>
                <div className="text-sm font-bold text-[#182438] truncate">{game.minAndroid}</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#DCE4EE] flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#FEF6E6] text-[#D97706] flex items-center justify-center flex-shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#64748B]">Updated</div>
                <div className="text-sm font-bold text-[#182438] truncate">
                  {formatDate(game.updatedDate)}
                </div>
              </div>
            </div>
          </div>

          {/* Content Tabs */}
          <div className="rounded-xl bg-white border border-[#DCE4EE] overflow-hidden">
            <div className="flex items-center gap-1 px-4 border-b border-[#DCE4EE]">
              <button
                type="button"
                onClick={() => setActiveTab('about')}
                className={`px-3 py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer -mb-px ${
                  activeTab === 'about'
                    ? 'border-[#0D9488] text-[#173B6C]'
                    : 'border-transparent text-[#64748B] hover:text-[#182438]'
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('features')}
                className={`px-3 py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer -mb-px ${
                  activeTab === 'features'
                    ? 'border-[#0D9488] text-[#173B6C]'
                    : 'border-transparent text-[#64748B] hover:text-[#182438]'
                }`}
              >
                Highlights ({game.features.length})
              </button>
              {game.whatsNew && (
                <button
                  type="button"
                  onClick={() => setActiveTab('changelog')}
                  className={`px-3 py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer -mb-px ${
                    activeTab === 'changelog'
                      ? 'border-[#0D9488] text-[#173B6C]'
                      : 'border-transparent text-[#64748B] hover:text-[#182438]'
                  }`}
                >
                  Release Notes
                </button>
              )}
            </div>

            <div className="p-5">
              {activeTab === 'about' && (
                <div className="space-y-4">
                  <p className="text-sm text-[#475569] leading-relaxed">{game.fullDescription}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {game.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#F4F6FA] border border-[#DCE4EE] text-xs font-medium text-[#475569]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'features' && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {game.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-[#F4F6FA] border border-[#E8EEF5] text-sm font-medium text-[#182438]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'changelog' && game.whatsNew && (
                <div className="space-y-1.5">
                  <div className="text-sm font-bold text-[#182438]">
                    Version {game.version} · {formatDate(game.updatedDate)}
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">{game.whatsNew}</p>
                </div>
              )}
            </div>
          </div>

          {/* Info Note */}
          <div className="p-3.5 rounded-xl bg-[#E6F6F4] border border-[#B8E6E0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#182438]">
            <span className="inline-flex items-center gap-2 font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#0D9488] flex-shrink-0" />
              <span>Informational casual game listing · Zero betting or gambling links.</span>
            </span>
            <code className="text-[11px] font-semibold text-[#173B6C] bg-white px-2 py-0.5 rounded border border-[#B8E6E0] self-start sm:self-auto">
              {game.packageName}
            </code>
          </div>

          {/* Related Titles */}
          {relatedGames.length > 0 && (
            <div className="space-y-3 pt-1">
              <h3 className="text-sm font-extrabold text-[#182438]">Related Titles</h3>
              <div className="grid grid-cols-1 gap-2.5">
                {relatedGames.map((relGame) => (
                  <GameCard
                    key={relGame.id}
                    game={relGame}
                    layout="list"
                    isSaved={savedIds.has(relGame.id)}
                    onSelect={onSelectGame}
                    onToggleSave={onToggleSave}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

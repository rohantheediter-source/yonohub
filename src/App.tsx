import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Award, ArrowRight, Star } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryFilters } from './components/CategoryFilters';
import { GameList } from './components/GameList';
import { GameImage } from './components/GameImage';
import { GameDetailsModal } from './components/GameDetailsModal';
import { AboutModal } from './components/AboutModal';
import { ContactModal } from './components/ContactModal';
import { LegalModal } from './components/LegalModal';
import { Toast } from './components/Toast';
import { Footer } from './components/Footer';

import type { Game, GameCategory, FilterState } from './types/game';
import { GAMES_DATA } from './data/gamesData';

const SAVED_STORAGE_KEY = 'yonohub_saved_games';

function loadSavedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return new Set(parsed.filter((item): item is string => typeof item === 'string'));
      }
    }
  } catch {
    // ignore storage errors
  }
  return new Set();
}

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    category: 'All Games',
    sortBy: 'popular',
    offlineOnly: false,
    editorsChoiceOnly: false,
    savedOnly: false,
  });

  const [savedIds, setSavedIds] = useState<Set<string>>(() => loadSavedIds());
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(Array.from(savedIds)));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const handleToggleSave = useCallback(
    (game: Game) => {
      setSavedIds((prev) => {
        const next = new Set(prev);
        if (next.has(game.id)) {
          next.delete(game.id);
          showToast(`Removed ${game.title} from saved`);
        } else {
          next.add(game.id);
          showToast(`Saved ${game.title}`);
        }
        return next;
      });
    },
    [showToast]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/game/')) {
        const slug = hash.replace('#/game/', '');
        const found = GAMES_DATA.find((g) => g.slug === slug || g.id === slug);
        if (found) {
          setSelectedGame(found);
        }
      } else if (hash === '' || hash === '#/') {
        setSelectedGame(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openGameDetails = useCallback((game: Game) => {
    setSelectedGame(game);
    window.location.hash = `#/game/${game.slug}`;
  }, []);

  const closeGameDetails = useCallback(() => {
    setSelectedGame(null);
    if (window.location.hash.startsWith('#/game/')) {
      window.history.pushState(null, '', window.location.pathname);
    }
  }, []);

  const scrollToGames = useCallback(() => {
    const el = document.getElementById('games-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenSearch = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 150);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setFilters({
      category: 'All Games',
      sortBy: 'popular',
      offlineOnly: false,
      editorsChoiceOnly: false,
      savedOnly: false,
    });
  }, []);

  const handleResetHome = useCallback(() => {
    handleResetFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [handleResetFilters]);

  const handleSelectCategory = useCallback((cat: GameCategory) => {
    setFilters((prev) => ({ ...prev, category: cat, savedOnly: false }));
  }, []);

  const handleUpdateFilters = useCallback((updates: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleToggleSavedOnly = useCallback(() => {
    setFilters((prev) => ({ ...prev, savedOnly: !prev.savedOnly }));
  }, []);

  const categoryCounts = useMemo<Record<GameCategory, number>>(
    () => ({
      'All Games': GAMES_DATA.length,
      Popular: GAMES_DATA.filter((g) => g.isPopular).length,
      'New Releases': GAMES_DATA.filter((g) => g.isNew).length,
      'Card Games': GAMES_DATA.filter((g) => g.category === 'Card Games').length,
      Arcade: GAMES_DATA.filter((g) => g.category === 'Arcade').length,
      'Board & Puzzle': GAMES_DATA.filter((g) => g.category === 'Board & Puzzle').length,
    }),
    []
  );

  const offlineGamesCount = useMemo(
    () => GAMES_DATA.filter((g) => g.isOffline).length,
    []
  );

  const editorsHighlights = useMemo(
    () => GAMES_DATA.filter((g) => g.isEditorsChoice).slice(0, 3),
    []
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    filters.category !== 'All Games' ||
    filters.sortBy !== 'popular' ||
    filters.offlineOnly ||
    filters.editorsChoiceOnly ||
    filters.savedOnly;

  const filteredGames = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return GAMES_DATA.filter((game) => {
      if (query) {
        const matches =
          game.title.toLowerCase().includes(query) ||
          game.shortDescription.toLowerCase().includes(query) ||
          game.developer.toLowerCase().includes(query) ||
          game.category.toLowerCase().includes(query) ||
          game.tags.some((t) => t.toLowerCase().includes(query));
        if (!matches) return false;
      }

      if (filters.savedOnly) {
        if (!savedIds.has(game.id)) return false;
      } else if (filters.category === 'Popular') {
        if (!game.isPopular) return false;
      } else if (filters.category === 'New Releases') {
        if (!game.isNew) return false;
      } else if (filters.category !== 'All Games') {
        if (game.category !== filters.category) return false;
      }

      if (filters.offlineOnly && !game.isOffline) return false;
      if (filters.editorsChoiceOnly && !game.isEditorsChoice) return false;

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'name') {
        return a.title.localeCompare(b.title);
      }
      if (filters.sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (filters.sortBy === 'newest') {
        return new Date(b.updatedDate).getTime() - new Date(a.updatedDate).getTime();
      }
      if (filters.sortBy === 'size') {
        const parseMb = (size: string) => parseFloat(size) || 0;
        return parseMb(a.fileSize) - parseMb(b.fileSize);
      }
      if (a.isPopular && !b.isPopular) return -1;
      if (!a.isPopular && b.isPopular) return 1;
      return b.rating - a.rating;
    });
  }, [searchQuery, filters, savedIds]);

  const currentSectionTitle = searchQuery.trim()
    ? `Results for "${searchQuery.trim()}"`
    : filters.savedOnly
    ? 'Saved Titles'
    : filters.category;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6FA] text-[#182438] selection:bg-[#0D9488]/20 selection:text-[#173B6C]">
      <Header
        currentCategory={filters.category}
        savedCount={savedIds.size}
        savedOnly={filters.savedOnly}
        onSelectCategory={handleSelectCategory}
        onToggleSavedOnly={handleToggleSavedOnly}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onOpenSearch={handleOpenSearch}
        onScrollToGames={scrollToGames}
        onResetHome={handleResetHome}
      />

      <main className="flex-1 w-full">
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClearSearch={() => setSearchQuery('')}
          games={GAMES_DATA}
          onSelectGame={openGameDetails}
          onScrollToGames={scrollToGames}
          totalGamesCount={GAMES_DATA.length}
          offlineGamesCount={offlineGamesCount}
          searchInputRef={searchInputRef}
        />

        {/* Categories + Catalog on #F4F6FA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 space-y-9">
          <CategoryFilters
            filters={filters}
            onSelectCategory={handleSelectCategory}
            onUpdateFilters={handleUpdateFilters}
            onResetFilters={handleResetFilters}
            categoryCounts={categoryCounts}
            savedCount={savedIds.size}
            hasActiveFilters={hasActiveFilters}
          />

          <GameList
            games={filteredGames}
            savedIds={savedIds}
            onSelectGame={openGameDetails}
            onToggleSave={handleToggleSave}
            onResetFilters={handleResetFilters}
            currentCategoryTitle={currentSectionTitle}
          />
        </div>

        {/* Alternating Soft-Navy Band: Editors' Highlights */}
        {!hasActiveFilters && editorsHighlights.length > 0 && (
          <section className="w-full bg-[#EAF0F7]/75 border-t border-[#DCE4EE] py-10 sm:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B45309] mb-1">
                    <Award className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>Editors&apos; Highlights</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#182438] tracking-tight">
                    Standout casual titles worth saving
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    handleUpdateFilters({ editorsChoiceOnly: true });
                    scrollToGames();
                  }}
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#173B6C] hover:text-[#0D9488] transition-colors cursor-pointer"
                >
                  <span>View all picks</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {editorsHighlights.map((game) => (
                  <button
                    key={game.id}
                    type="button"
                    onClick={() => openGameDetails(game)}
                    className="pro-card group text-left rounded-2xl bg-white border border-[#DCE4EE] hover:border-[#173B6C]/40 p-5 flex flex-col gap-3 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <GameImage category={game.category} size="md" />
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FEF6E6] border border-[#F5DFB0] text-xs font-bold text-[#92400E]">
                        <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                        {game.rating.toFixed(1)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#182438] group-hover:text-[#173B6C] transition-colors">
                        {game.title}
                      </h3>
                      <p className="text-xs text-[#475569] line-clamp-2 mt-1 leading-relaxed">
                        {game.shortDescription}
                      </p>
                    </div>
                    <div className="pt-1 mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#0D9488] group-hover:translate-x-0.5 transition-transform">
                      <span>Inspect profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onOpenPrivacy={() => setLegalType('privacy')}
        onOpenTerms={() => setLegalType('terms')}
        onSelectCategory={(cat) => {
          handleSelectCategory(cat);
          scrollToGames();
        }}
      />

      <GameDetailsModal
        key={selectedGame?.id ?? 'none'}
        game={selectedGame}
        isSaved={selectedGame ? savedIds.has(selectedGame.id) : false}
        savedIds={savedIds}
        onClose={closeGameDetails}
        onToggleSave={handleToggleSave}
        allGames={GAMES_DATA}
        onSelectGame={openGameDetails}
        onShowToast={showToast}
      />

      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        onShowToast={showToast}
      />

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />

      <Toast message={toastMessage} />
    </div>
  );
}

export default App;

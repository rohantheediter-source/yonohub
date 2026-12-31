import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Award, ArrowRight, Star } from 'lucide-react';
import { Header, type NavSection } from './components/Header';
import { CategoryFilters } from './components/CategoryFilters';
import { GameList } from './components/GameList';
import { GameImage } from './components/GameImage';
import { InfoModal, type InfoModalType } from './components/InfoModal';
import { GameDetailsModal } from './components/GameDetailsModal';
import { ContactModal } from './components/ContactModal';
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
    editorsChoiceOnly: false,
    savedOnly: false,
  });

  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(() => loadSavedIds());
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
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

  const scrollToElement = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToGames = useCallback(() => {
    scrollToElement('games-section');
  }, [scrollToElement]);

  const handleNavigate = useCallback(
    (section: NavSection) => {
      if (section === 'about' || section === 'contact' || section === 'privacy') {
        setInfoModal(section);
        return;
      }
      setInfoModal(null);
      setActiveSection(section);
      if (section === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (section === 'games') {
        scrollToElement('games-section');
      }
    },
    [scrollToElement]
  );

  // Track Home vs Games while scrolling (About/Contact/Privacy open in popups)
  useEffect(() => {
    const handleScroll = () => {
      setActiveSection(window.scrollY < 220 ? 'home' : 'games');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenSearch = useCallback(() => {
    setActiveSection('games');
    const el = document.getElementById('games-filter-bar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 180);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setFilters({
      category: 'All Games',
      sortBy: 'popular',
      editorsChoiceOnly: false,
      savedOnly: false,
    });
  }, []);

  const handleSelectCategory = useCallback((cat: GameCategory) => {
    setFilters((prev) => ({ ...prev, category: cat, savedOnly: false }));
  }, []);

  const handleUpdateFilters = useCallback((updates: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleToggleSavedOnly = useCallback(() => {
    setFilters((prev) => ({ ...prev, savedOnly: !prev.savedOnly }));
    scrollToElement('games-section');
    setActiveSection('games');
  }, [scrollToElement]);

  const categoryCounts = useMemo<Record<GameCategory, number>>(
    () => ({
      'All Games': GAMES_DATA.length,
      Popular: GAMES_DATA.filter((g) => g.isPopular).length,
      'New Releases': GAMES_DATA.filter((g) => g.isNew).length,
      Diwa: GAMES_DATA.filter((g) => g.category === 'Diwa').length,
      Rummy: GAMES_DATA.filter((g) => g.category === 'Rummy').length,
      'Slots & Arcade': GAMES_DATA.filter((g) => g.category === 'Slots & Arcade').length,
    }),
    []
  );

  const editorsHighlights = useMemo(
    () => GAMES_DATA.filter((g) => g.isEditorsChoice && g.icon).slice(0, 3),
    []
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    filters.category !== 'All Games' ||
    filters.sortBy !== 'popular' ||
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
    <div className="min-h-screen flex flex-col text-[#0F2A18] selection:bg-[#1FE04A]/35 selection:text-[#053B14]">
      <Header
        activeSection={infoModal ?? activeSection}
        savedCount={savedIds.size}
        savedOnly={filters.savedOnly}
        onNavigate={handleNavigate}
        onToggleSavedOnly={handleToggleSavedOnly}
        onOpenContactModal={() => setIsContactOpen(true)}
        onOpenSearch={handleOpenSearch}
      />

      <main className="flex-1 w-full">
        {/* Hero Banner + Filter Bar + Catalog */}
        <div id="home-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-9 sm:pt-6 sm:pb-11 space-y-6">
          <section
            aria-label="Hero banner"
            className="w-full h-[180px] sm:h-[260px] lg:h-[360px] rounded-2xl overflow-hidden border border-[#BFE3C8] shadow-[0_12px_30px_-10px_rgba(11,107,42,0.22),0_0_16px_rgba(31,224,74,0.18)] bg-white"
          >
            <img
              src="/hero-banner.jpg"
              alt="Yono App Hub — Explore, Play, Grow"
              className="w-full h-full object-cover block"
              loading="eager"
              fetchPriority="high"
            />
          </section>

          <div id="games-filter-bar" className="scroll-mt-20">
            <CategoryFilters
              filters={filters}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onClearSearch={() => setSearchQuery('')}
              onSelectCategory={handleSelectCategory}
              onUpdateFilters={handleUpdateFilters}
              onResetFilters={handleResetFilters}
              categoryCounts={categoryCounts}
              savedCount={savedIds.size}
              hasActiveFilters={hasActiveFilters}
              searchInputRef={searchInputRef}
            />
          </div>

          <GameList
            games={filteredGames}
            savedIds={savedIds}
            onSelectGame={openGameDetails}
            onToggleSave={handleToggleSave}
            onResetFilters={handleResetFilters}
            currentCategoryTitle={currentSectionTitle}
          />
        </div>

        {/* Alternating Soft-Green Band: Editors' Highlights */}
        {!hasActiveFilters && editorsHighlights.length > 0 && (
          <section className="w-full bg-[#F2F7F3]/85 border-t border-[#BFE3C8] py-10 sm:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1FE04A] text-[11px] font-bold uppercase tracking-wider text-[#053B14] mb-1.5">
                    <Award className="w-3.5 h-3.5 text-[#053B14]" />
                    <span>Editors&apos; Highlights</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0F2A18] tracking-tight">
                    Standout picks worth saving
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    handleUpdateFilters({ editorsChoiceOnly: true });
                    scrollToGames();
                  }}
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#0B6B2A] hover:text-[#14A83A] transition-colors cursor-pointer"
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
                    className="pro-card group text-left rounded-2xl bg-white border border-[#BFE3C8] hover:border-[#1FE04A] p-5 flex flex-col gap-3 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <GameImage src={game.icon} alt={game.title} category={game.category} size="md" />
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#1FE04A] border border-[#16B83C] text-xs font-bold text-[#053B14]">
                        <Star className="w-3 h-3 fill-[#053B14] text-[#053B14]" />
                        {game.rating.toFixed(1)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0F2A18] group-hover:text-[#0B6B2A] transition-colors">
                        {game.title}
                      </h3>
                      <p className="text-xs text-[#4C6B58] line-clamp-2 mt-1 leading-relaxed">
                        {game.shortDescription}
                      </p>
                    </div>
                    <div className="pt-1 mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#0B6B2A] group-hover:translate-x-0.5 transition-transform">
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
        onOpenAbout={() => setInfoModal('about')}
        onOpenContact={() => setInfoModal('contact')}
        onOpenPrivacy={() => setInfoModal('privacy')}
        onOpenTerms={() => setInfoModal('privacy')}
        onSelectCategory={(cat) => {
          handleSelectCategory(cat);
          scrollToGames();
        }}
      />

      <InfoModal
        type={infoModal}
        onClose={() => setInfoModal(null)}
        onOpenFeedback={() => setIsContactOpen(true)}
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

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        onShowToast={showToast}
      />

      <Toast message={toastMessage} />
    </div>
  );
}

export default App;

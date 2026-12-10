import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  LayoutGrid,
  Menu,
  Smartphone,
  UserRound,
  WifiOff,
  X,
} from 'lucide-react';
import {
  BOTS,
  COURSE_INFO,
  calculateCourseProgress,
  filterBots,
  getBotById,
  getBotInteraction,
  markBotAction,
  migrateLegacyVisitedIds,
  resolveAssetUrl,
  toggleBotInList,
  type BotPhase,
  type BotProgressMap,
} from './data/bots';
import { useOnlineStatus, usePWAInstall } from './hooks/usePWAInstall';
import { CourseSidebar } from './components/CourseSidebar';
import { BotFichaCard } from './components/BotFichaCard';
import { BotGrid } from './components/BotGrid';
import { PWAInstallModal } from './components/PWAInstallModal';
import { DesignThinkingModal } from './components/DesignThinkingModal';
import { MobileLaunchHelper } from './components/MobileLaunchHelper';
import {
  logConnectionOncePerSession,
  logHablarClick,
} from './utils/sheetsLogger';

const STORAGE_KEYS = {
  selectedBot: 'rc_selected_bot_v1',
  botProgress: 'rc_bot_progress_v1',
  visitedBots: 'rc_visited_bots_v1',
  favoriteBots: 'rc_favorite_bots_v1',
  bannerDismissed: 'rc_install_banner_dismissed_v1',
  mobileHelperDismissed: 'rc_mobile_launch_helper_dismissed_v1',
};

function readStoredList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function readStoredBotProgress(): BotProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.botProgress);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        const clean: BotProgressMap = {};
        for (const bot of BOTS) {
          const entry = (parsed as Record<string, unknown>)[bot.id];
          if (entry && typeof entry === 'object') {
            clean[bot.id] = {
              ficha: Boolean((entry as { ficha?: unknown }).ficha),
              chat: Boolean((entry as { chat?: unknown }).chat),
            };
          }
        }
        return clean;
      }
    }
    const legacy = readStoredList(STORAGE_KEYS.visitedBots);
    if (legacy.length > 0) {
      return migrateLegacyVisitedIds(legacy);
    }
    return {};
  } catch {
    return {};
  }
}

export default function App() {
  const [selectedBotId, setSelectedBotId] = useState<string>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const paramBot = params.get('bot');
      if (paramBot && BOTS.some((b) => b.id === paramBot)) return paramBot;
      const saved = localStorage.getItem(STORAGE_KEYS.selectedBot);
      return saved && BOTS.some((b) => b.id === saved) ? saved : BOTS[0].id;
    } catch {
      return BOTS[0].id;
    }
  });

  const [viewMode, setViewMode] = useState<'ficha' | 'grid'>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('view') === 'ficha' || params.get('bot')) {
        return 'ficha';
      }
      return 'grid';
    } catch {
      return 'grid';
    }
  });

  const [botProgress, setBotProgress] = useState<BotProgressMap>(() =>
    readStoredBotProgress()
  );
  const [favoriteBotIds, setFavoriteBotIds] = useState<string[]>(() =>
    readStoredList(STORAGE_KEYS.favoriteBots)
  );
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.bannerDismissed) === '1';
    } catch {
      return false;
    }
  });

  const [phaseFilter, setPhaseFilter] = useState<BotPhase>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
  const [mobileHelperBotId, setMobileHelperBotId] = useState<string | null>(null);

  const { canPromptNatively, isInstalled, platform, triggerNativeInstall } =
    usePWAInstall();
  const isOnline = useOnlineStatus();

  useEffect(() => {
    logConnectionOncePerSession({
      platform,
      isStandalone: isInstalled,
      viewMode,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.selectedBot, selectedBotId);
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedBotId]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.botProgress,
        JSON.stringify(botProgress)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [botProgress]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.favoriteBots,
        JSON.stringify(favoriteBotIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteBotIds]);

  const activeBot = useMemo(() => getBotById(selectedBotId), [selectedBotId]);
  const activeBotIndex = useMemo(
    () => BOTS.findIndex((b) => b.id === activeBot.id),
    [activeBot.id]
  );

  useEffect(() => {
    if (viewMode === 'ficha') {
      setBotProgress((prev) => markBotAction(prev, activeBot.id, 'ficha'));
    }
  }, [viewMode, activeBot.id]);

  const filteredBots = useMemo(
    () => filterBots(BOTS, phaseFilter, searchQuery),
    [phaseFilter, searchQuery]
  );
  const progressPercent = useMemo(
    () => calculateCourseProgress(botProgress, BOTS.length),
    [botProgress]
  );

  const handleSelectBot = (botId: string) => {
    setSelectedBotId(botId);
    setViewMode('ficha');
  };

  const handleLaunchBot = (botId: string) => {
    setBotProgress((prev) => markBotAction(prev, botId, 'chat'));
    logHablarClick({
      bot: getBotById(botId),
      platform,
      isStandalone: isInstalled,
      viewMode,
    });
  };

  const handleDismissMobileHelper = () => {
    setMobileHelperBotId(null);
    try {
      localStorage.setItem(STORAGE_KEYS.mobileHelperDismissed, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const handleToggleFavorite = (botId: string) => {
    setFavoriteBotIds((prev) => toggleBotInList(prev, botId));
  };

  const handlePrevBot = () => {
    const prevIdx = (activeBotIndex - 1 + BOTS.length) % BOTS.length;
    setSelectedBotId(BOTS[prevIdx].id);
  };

  const handleNextBot = () => {
    const nextIdx = (activeBotIndex + 1) % BOTS.length;
    setSelectedBotId(BOTS[nextIdx].id);
  };

  const handleInstallAction = async () => {
    if (canPromptNatively) {
      const accepted = await triggerNativeInstall();
      if (!accepted) {
        setIsInstallModalOpen(true);
      }
    } else {
      setIsInstallModalOpen(true);
    }
  };

  const handleDismissBanner = () => {
    setBannerDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEYS.bannerDismissed, '1');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex">
      {/* Left Course Sidebar */}
      <CourseSidebar
        bots={BOTS}
        selectedBotId={activeBot.id}
        viewMode={viewMode}
        botProgress={botProgress}
        favoriteBotIds={favoriteBotIds}
        progressPercent={progressPercent}
        isInstalled={isInstalled}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        onSelectBot={handleSelectBot}
        onSelectGrid={() => setViewMode('grid')}
        onOpenInstall={handleInstallAction}
      />

      {/* Right Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Course Header Bar + Signature Blue Rule */}
        <header className="sticky top-0 z-30 bg-white">
          <div className="px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Abrir menú del curso"
                className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="min-w-0">
                <h1 className="text-base sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight truncate">
                  <span className="sm:hidden">{COURSE_INFO.appName}</span>
                  <span className="hidden sm:inline">{COURSE_INFO.welcomeTitle}</span>
                </h1>
                <p className="hidden sm:block mt-0.5 text-xs sm:text-sm font-medium text-slate-600 truncate">
                  {COURSE_INFO.welcomeSubtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {/* View mode switcher */}
              <div
                className="hidden sm:flex items-center gap-1 rounded-lg bg-slate-100 p-1"
                role="group"
                aria-label="Modo de vista"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('ficha')}
                  aria-pressed={viewMode === 'ficha'}
                  className={`min-h-[34px] inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    viewMode === 'ficha'
                      ? 'bg-white text-[#007CB5] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <UserRound className="w-3.5 h-3.5" />
                  Ficha
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={`min-h-[34px] inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-white text-[#007CB5] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Todos (7)
                </button>
              </div>

              {/* Prominent PWA Install CTA */}
              {isInstalled ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap">
                  <CheckCircle2 className="w-4 h-4" />
                  App instalada
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleInstallAction}
                  className="min-h-[42px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#0099DC] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#007CB5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Instalar App</span>
                </button>
              )}
            </div>
          </div>

          {/* Signature horizontal bright blue bar matching screenshot */}
          <div className="h-2.5 w-full bg-[#0099DC]" aria-hidden="true" />
        </header>

        {/* Main Content */}
        <main className="flex-1 bg-slate-50/40 px-4 py-6 sm:px-8 sm:py-8">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Mobile quick view switcher */}
            <div className="flex sm:hidden items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 w-full">
                <button
                  type="button"
                  onClick={() => setViewMode('ficha')}
                  aria-pressed={viewMode === 'ficha'}
                  className={`flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    viewMode === 'ficha'
                      ? 'bg-white text-[#007CB5] shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  <UserRound className="w-3.5 h-3.5" />
                  Ficha de {activeBot.name}
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={`flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-white text-[#007CB5] shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Los 7 bots
                </button>
              </div>
            </div>

            {/* Prominent Install Invitation Card (inline, non-sticky) */}
            {!isInstalled && !bannerDismissed && (
              <section
                aria-label="Invitación para instalar la aplicación"
                className="rounded-xl bg-sky-50/90 border border-sky-200 px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <img
                    src={resolveAssetUrl('/pwa-192x192.png', import.meta.env.BASE_URL)}
                    alt="Icono de Recursos Ciberhumanos"
                    className="w-12 h-12 rounded-xl shadow-xs shrink-0"
                  />
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-bold text-[#072B57]">
                      Descarga los 7 bots en tu teléfono o escritorio
                    </h2>
                    <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                      Instala <strong className="text-slate-800">{COURSE_INFO.appName}</strong> como app para abrir a Nexi, Empati, Clariti, Creati, Meikeri y Harmoni en un toque.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleInstallAction}
                    className="min-h-[44px] flex-1 md:flex-initial inline-flex items-center justify-center gap-2 rounded-full bg-[#0099DC] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#007CB5] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4 shrink-0" />
                    <span>Descargar e instalar</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDismissBanner}
                    aria-label="Ocultar aviso de instalación"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-sky-100/70 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </section>
            )}

            {/* Primary Workspace Content */}
            {viewMode === 'ficha' ? (
              <BotFichaCard
                bot={activeBot}
                botIndex={activeBotIndex}
                totalBots={BOTS.length}
                isFavorite={favoriteBotIds.includes(activeBot.id)}
                interaction={getBotInteraction(botProgress, activeBot.id)}
                platform={platform}
                onToggleFavorite={handleToggleFavorite}
                onLaunchBot={handleLaunchBot}
                onOpenMobileHelp={(botId) => setMobileHelperBotId(botId)}
                onPrevBot={handlePrevBot}
                onNextBot={handleNextBot}
              />
            ) : (
              <BotGrid
                bots={filteredBots}
                phaseFilter={phaseFilter}
                searchQuery={searchQuery}
                botProgress={botProgress}
                favoriteBotIds={favoriteBotIds}
                platform={platform}
                onChangePhase={setPhaseFilter}
                onChangeSearch={setSearchQuery}
                onResetFilters={() => {
                  setPhaseFilter('Todos');
                  setSearchQuery('');
                }}
                onSelectBot={handleSelectBot}
                onLaunchBot={handleLaunchBot}
                onToggleFavorite={handleToggleFavorite}
                onOpenGuide={() => setIsGuideModalOpen(true)}
              />
            )}

            {/* Clean course footer */}
            <footer className="pt-2 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
              <p>
                {COURSE_INFO.appName} · {COURSE_INFO.courseTitle}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <button
                  type="button"
                  onClick={() => setMobileHelperBotId(activeBot.id)}
                  className="text-left sm:text-right font-semibold text-slate-600 hover:text-[#007CB5] hover:underline cursor-pointer"
                >
                  ¿No se abre un bot en el móvil?
                </button>
                <button
                  type="button"
                  onClick={() => setIsInstallModalOpen(true)}
                  className="text-left sm:text-right font-semibold text-[#007CB5] hover:underline cursor-pointer"
                >
                  Cómo instalar en iPhone, Android o PC
                </button>
              </div>
            </footer>
          </div>
        </main>
      </div>

      {/* Offline Indicator */}
      {!isOnline && (
        <div
          role="status"
          className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
        >
          <WifiOff className="w-4 h-4 shrink-0" />
          <span>Modo sin conexión — Fichas en caché disponibles</span>
        </div>
      )}

      {/* Guided PWA Install Modal */}
      <PWAInstallModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
        initialPlatform={platform}
        canPromptNatively={canPromptNatively}
        onNativeInstall={triggerNativeInstall}
      />

      {/* Design Thinking + Nexi Guide Modal */}
      <DesignThinkingModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
        onSelectPhase={(phase) => {
          setPhaseFilter(phase);
          setViewMode('grid');
        }}
        onSelectBot={handleSelectBot}
      />

      {/* Mobile First-Launch Helper Modal */}
      <MobileLaunchHelper
        bot={mobileHelperBotId ? getBotById(mobileHelperBotId) : null}
        onClose={() => setMobileHelperBotId(null)}
        onDismissForever={handleDismissMobileHelper}
      />
    </div>
  );
}

import React from 'react';
import { Check, Download, LayoutGrid, Star, X } from 'lucide-react';
import { BOTS, COURSE_INFO, type BotProfile } from '../data/bots';

interface CourseSidebarProps {
  bots: BotProfile[];
  selectedBotId: string;
  viewMode: 'ficha' | 'grid';
  visitedBotIds: string[];
  favoriteBotIds: string[];
  progressPercent: number;
  isInstalled: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectBot: (botId: string) => void;
  onSelectGrid: () => void;
  onOpenInstall: () => void;
}

export const CourseSidebar: React.FC<CourseSidebarProps> = ({
  bots,
  selectedBotId,
  viewMode,
  visitedBotIds,
  favoriteBotIds,
  progressPercent,
  isInstalled,
  isMobileOpen,
  onCloseMobile,
  onSelectBot,
  onSelectGrid,
  onOpenInstall,
}) => {
  const sidebarContent = (
    <div className="flex h-full flex-col bg-white border-r border-slate-200 select-none">
      {/* Course Blue Header Block (matches screenshot) */}
      <div className="bg-[#0099DC] px-6 pt-7 pb-6 text-white relative shrink-0">
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Cerrar menú del curso"
          className="lg:hidden absolute top-3 right-3 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-white/90 hover:bg-white/15 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-semibold tracking-wide text-sky-100">
          {COURSE_INFO.appName}
        </p>
        <h2 className="mt-1.5 text-xl font-bold leading-snug tracking-tight text-white">
          {COURSE_INFO.courseTitle}
        </h2>

        {/* Progress bar matching screenshot */}
        <div className="mt-6">
          <div className="h-1 w-full rounded-full bg-white/30 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] font-bold tracking-wider text-white/95 tabular-nums">
            {progressPercent}% COMPLETA
          </p>
        </div>
      </div>

      {/* Scrollable Course Navigation */}
      <nav aria-label="Bots del curso" className="flex-1 overflow-y-auto py-4">
        <div className="px-6 pb-2">
          <p className="text-[11px] font-bold tracking-wider text-slate-500">
            VISTA GENERAL
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onSelectGrid();
            onCloseMobile();
          }}
          className={`w-full min-h-[46px] px-6 py-3 flex items-center justify-between gap-3 text-left text-sm transition-colors cursor-pointer ${
            viewMode === 'grid'
              ? 'bg-sky-50 text-[#007CB5] font-semibold'
              : 'text-slate-700 hover:bg-slate-50 font-medium'
          }`}
        >
          <span className="flex items-center gap-3 min-w-0">
            <LayoutGrid className="w-4 h-4 shrink-0 text-slate-400" />
            <span className="truncate">Todos los bots (7)</span>
          </span>
          <span className="text-xs font-semibold text-slate-500 tabular-nums shrink-0">
            {BOTS.length}
          </span>
        </button>

        <div className="px-6 pt-5 pb-2 border-t border-slate-100 mt-2">
          <p className="text-[11px] font-bold tracking-wider text-slate-500">
            RECURSOS CIBERHUMANOS
          </p>
        </div>

        <ul className="divide-y divide-slate-100/80">
          {bots.map((bot) => {
            const isActive = viewMode === 'ficha' && selectedBotId === bot.id;
            const isVisited = visitedBotIds.includes(bot.id);
            const isFavorite = favoriteBotIds.includes(bot.id);

            return (
              <li key={bot.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectBot(bot.id);
                    onCloseMobile();
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full min-h-[52px] px-6 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-slate-100 text-slate-900 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 font-medium'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    {/* Minimalist list lines icon matching LMS screenshot */}
                    <svg
                      className="w-4 h-4 shrink-0 text-slate-400"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 4h12M2 8h8M2 12h10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="min-w-0">
                      <span className="block text-sm truncate">{bot.name}</span>
                      <span className="block text-[11px] font-normal text-slate-500 truncate">
                        {bot.phase}
                      </span>
                    </span>
                  </span>

                  <span className="flex items-center gap-2 shrink-0">
                    {isFavorite && (
                      <Star
                        className="w-3.5 h-3.5 text-amber-500 fill-amber-400"
                        aria-label="Favorito"
                      />
                    )}
                    {/* Progress Ring matching screenshot */}
                    {isVisited ? (
                      <span
                        className="w-5 h-5 rounded-full bg-[#0099DC] text-white flex items-center justify-center"
                        title="Bot consultado"
                      >
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </span>
                    ) : (
                      <span
                        className={`w-5 h-5 rounded-full border-2 ${
                          isActive
                            ? 'border-[#0099DC] border-t-slate-200'
                            : 'border-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Install invitation footer in sidebar */}
      {!isInstalled && (
        <div className="p-4 border-t border-slate-200 bg-slate-50/70 shrink-0">
          <button
            type="button"
            onClick={() => {
              onOpenInstall();
              onCloseMobile();
            }}
            className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-xl bg-[#0099DC] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#007CB5] transition-colors shadow-xs whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Instalar en dispositivo</span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-80 max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

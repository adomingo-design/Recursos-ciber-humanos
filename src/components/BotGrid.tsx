import React from 'react';
import {
  ExternalLink,
  HelpCircle,
  MessageCircle,
  Search,
  Star,
  X,
} from 'lucide-react';
import {
  BOT_PHASES,
  getBotInteraction,
  getBotLaunchTarget,
  resolveAssetUrl,
  type BotPhase,
  type BotProfile,
  type BotProgressMap,
} from '../data/bots';
import { type InstallPlatform } from '../hooks/usePWAInstall';
import { BotProgressRing } from './BotProgressRing';

interface BotGridProps {
  bots: BotProfile[];
  phaseFilter: BotPhase;
  searchQuery: string;
  botProgress: BotProgressMap;
  favoriteBotIds: string[];
  platform: InstallPlatform;
  onChangePhase: (phase: BotPhase) => void;
  onChangeSearch: (query: string) => void;
  onResetFilters: () => void;
  onSelectBot: (botId: string) => void;
  onLaunchBot: (botId: string) => void;
  onToggleFavorite: (botId: string) => void;
  onOpenGuide: () => void;
}

export const BotGrid: React.FC<BotGridProps> = ({
  bots,
  phaseFilter,
  searchQuery,
  botProgress,
  favoriteBotIds,
  platform,
  onChangePhase,
  onChangeSearch,
  onResetFilters,
  onSelectBot,
  onLaunchBot,
  onToggleFavorite,
  onOpenGuide,
}) => {
  return (
    <section aria-label="Granja completa de bots" className="space-y-6">
      {/* Search + Phase Filter Toolbar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="relative w-full xl:max-w-[230px]">
          <label htmlFor="bot-search" className="sr-only">
            Buscar bot por nombre o habilidad
          </label>
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="bot-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Buscar bot o habilidad..."
            className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-white pl-10 pr-9 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#0099DC]/40 focus:border-[#0099DC]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearch('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Segmented phase filter buttons + Design Thinking help button */}
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 rounded-xl bg-slate-100 p-1 min-w-0"
            role="group"
            aria-label="Filtrar por fase"
          >
            {BOT_PHASES.map((phase) => {
              const active = phaseFilter === phase;
              return (
                <button
                  key={phase}
                  type="button"
                  onClick={() => onChangePhase(phase)}
                  aria-pressed={active}
                  className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#007CB5] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {phase}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenGuide}
            aria-label="Ayuda sobre Design Thinking y Nexi"
            title="Cómo encaja cada bot en el recorrido Design Thinking"
            className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-[#007CB5] hover:bg-sky-100/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Guía</span>
          </button>
        </div>
      </div>

      {/* Empty state */}
      {bots.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-[#FAF7EE] p-8 text-center">
          <p className="text-base font-semibold text-slate-900">
            No encontramos bots con ese filtro
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Prueba con otra palabra clave o vuelve a mostrar las 7 unidades del curso.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 min-h-[42px] inline-flex items-center justify-center rounded-full bg-[#0099DC] px-5 py-2 text-sm font-semibold text-white hover:bg-[#007CB5] transition-colors cursor-pointer"
          >
            Mostrar los 7 bots
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {bots.map((bot) => {
            const interaction = getBotInteraction(botProgress, bot.id);
            const completedCount =
              (interaction.ficha ? 1 : 0) + (interaction.chat ? 1 : 0);
            const isFavorite = favoriteBotIds.includes(bot.id);
            const launchTarget = getBotLaunchTarget(bot.url, platform);

            return (
              <article
                key={bot.id}
                className="flex flex-col rounded-xl bg-white border border-slate-200 shadow-[0_4px_18px_rgba(15,23,42,0.05)] overflow-hidden"
              >
                <div className="bg-[#DFF0FA] border-b border-sky-100 overflow-hidden">
                  <img
                    src={resolveAssetUrl(bot.image, import.meta.env.BASE_URL)}
                    alt={`Banner de ${bot.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[24/10] object-cover object-center block"
                  />
                </div>

                <div className="flex-1 p-5 flex flex-col justify-between bg-[#FAF7EE]">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="truncate">{bot.unit}</span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold tabular-nums shrink-0 ${
                          completedCount > 0 ? 'text-[#007CB5]' : 'text-slate-400'
                        }`}
                      >
                        <BotProgressRing
                          botName={bot.name}
                          interaction={interaction}
                          size="sm"
                        />
                        <span>{completedCount}/2</span>
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <h3 className="text-xl font-extrabold italic text-slate-900">
                        {bot.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(bot.id)}
                        aria-label={
                          isFavorite
                            ? `Quitar a ${bot.name} de favoritos`
                            : `Guardar a ${bot.name} en favoritos`
                        }
                        aria-pressed={isFavorite}
                        className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-amber-200/80 bg-white/80 text-slate-500 hover:text-amber-500 transition-colors shrink-0 cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            isFavorite ? 'text-amber-500 fill-amber-400' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                      {bot.professionTitle} — {bot.tagline}.
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-amber-200/70 flex items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectBot(bot.id)}
                      className="min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Ver ficha
                    </button>

                    <a
                      href={launchTarget.href}
                      target={launchTarget.openInNewTab ? '_blank' : undefined}
                      rel={launchTarget.openInNewTab ? 'noopener noreferrer' : undefined}
                      onClick={() => onLaunchBot(bot.id)}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0099DC] px-4 py-2 text-xs font-bold text-white hover:bg-[#007CB5] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Hablar</span>
                      <ExternalLink className="w-3 h-3 opacity-85" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

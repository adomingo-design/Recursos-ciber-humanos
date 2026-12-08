import React from 'react';
import { ArrowRight, Compass, Wrench, X } from 'lucide-react';
import {
  BOTS,
  DESIGN_THINKING_OVERVIEW,
  DESIGN_THINKING_STEPS,
  resolveAssetUrl,
  type BotPhase,
} from '../data/bots';

interface DesignThinkingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPhase: (phase: BotPhase) => void;
  onSelectBot: (botId: string) => void;
}

export const DesignThinkingModal: React.FC<DesignThinkingModalProps> = ({
  isOpen,
  onClose,
  onSelectPhase,
  onSelectBot,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dt-guide-modal-title"
    >
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        {/* Course Blue Header */}
        <div className="bg-[#0099DC] px-5 py-4 sm:px-6 sm:py-5 text-white flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0 mt-0.5">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2
                id="dt-guide-modal-title"
                className="text-lg sm:text-xl font-bold tracking-tight"
              >
                {DESIGN_THINKING_OVERVIEW.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-sky-50 leading-relaxed">
                {DESIGN_THINKING_OVERVIEW.courseMapNote}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía de Design Thinking"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-white/90 hover:bg-white/15 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Mini-Guide Body */}
        <div className="overflow-y-auto flex-1 bg-slate-50/60">
          {/* What is Design Thinking Explainer */}
          <section
            aria-labelledby="what-is-dt-heading"
            className="bg-white px-5 py-4 sm:px-6 sm:py-5 border-b border-slate-200"
          >
            <h3
              id="what-is-dt-heading"
              className="text-sm sm:text-base font-bold text-[#072B57]"
            >
              {DESIGN_THINKING_OVERVIEW.whatIsTitle}
            </h3>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              {DESIGN_THINKING_OVERVIEW.whatIsDescription}
            </p>

            {/* Clean 5-phase sequence indicator (interactive phase shortcuts) */}
            <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs">
              <span className="font-semibold text-slate-500 mr-1">
                Las 5 fases:
              </span>
              {DESIGN_THINKING_STEPS.filter((s) => s.phase !== 'Conexión').map(
                (step, index, arr) => (
                  <React.Fragment key={step.phase}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectPhase(step.phase);
                        onClose();
                      }}
                      className="font-semibold text-[#007CB5] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      {index + 1}. {step.phase}
                    </button>
                    {index < arr.length - 1 && (
                      <ArrowRight
                        className="w-3 h-3 text-slate-400 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </React.Fragment>
                )
              )}
            </div>
          </section>

          {/* Phase-by-phase cards with objective, key tool, and bot thumbnail(s) */}
          <div className="p-5 sm:p-6 space-y-4">
            {DESIGN_THINKING_STEPS.map((step) => {
              const isOrchestrator = step.phase === 'Conexión';
              const stepBots = BOTS.filter((b) => step.botIds.includes(b.id));

              return (
                <article
                  key={step.phase}
                  className={`rounded-xl border p-4 sm:p-5 ${
                    isOrchestrator
                      ? 'bg-sky-50/80 border-sky-200'
                      : 'bg-[#FAF7EE] border-amber-200/80'
                  }`}
                >
                  {/* Step Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#007CB5]">
                        <span>{step.stepLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{step.phase}</span>
                      </div>
                      <h3 className="mt-1 text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        {step.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onSelectPhase(step.phase);
                        onClose();
                      }}
                      className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:text-[#007CB5] hover:border-sky-300 transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
                    >
                      Filtrar fase
                    </button>
                  </div>

                  {/* Objective & Key Tool */}
                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                    <p>
                      <strong className="font-semibold text-slate-900">
                        Objetivo:
                      </strong>{' '}
                      {step.objective}
                    </p>

                    <div className="pt-2 border-t border-slate-200/60 flex items-start gap-2">
                      <Wrench
                        className="w-4 h-4 text-[#007CB5] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p className="min-w-0">
                        <strong className="font-semibold text-[#072B57]">
                          Herramienta clave — {step.keyTool}:
                        </strong>{' '}
                        <span className="text-slate-700">{step.keyToolHint}</span>
                      </p>
                    </div>
                  </div>

                  {/* Assigned Bot(s) with Miniature Thumbnail */}
                  <div className="mt-3.5 pt-3 border-t border-slate-200/70 space-y-2.5">
                    <p className="text-xs font-semibold text-slate-500">
                      {stepBots.length > 1
                        ? 'Bots asignados a esta fase'
                        : isOrchestrator
                        ? 'Bot orquestador del curso'
                        : 'Bot asignado a esta fase'}
                    </p>

                    <div
                      className={`grid gap-2.5 ${
                        stepBots.length > 1
                          ? 'grid-cols-1 sm:grid-cols-2'
                          : 'grid-cols-1'
                      }`}
                    >
                      {stepBots.map((bot) => (
                        <div
                          key={bot.id}
                          className="flex items-center justify-between gap-3 rounded-xl bg-white/95 border border-slate-200/90 p-2.5"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={resolveAssetUrl(
                                bot.image,
                                import.meta.env.BASE_URL
                              )}
                              alt={`Miniatura de ${bot.name}`}
                              referrerPolicy="no-referrer"
                              className="w-20 h-10 rounded-lg object-cover object-center bg-[#DFF0FA] border border-sky-100 shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-bold italic text-slate-900 truncate">
                                {bot.name}
                              </p>
                              <p className="text-xs text-slate-600 truncate">
                                {bot.professionTitle}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              onSelectBot(bot.id);
                              onClose();
                            }}
                            className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#0099DC] text-xs font-bold text-white hover:bg-[#007CB5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Ver ficha
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 sm:px-6 sm:py-4 bg-white border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-slate-500 hidden sm:block">
            Pulsa en cualquier fase o en «Ver ficha» para ir directo al bot.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 py-2 rounded-lg bg-slate-900 text-xs font-semibold text-white hover:bg-slate-800 transition-colors ml-auto cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};

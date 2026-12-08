import React from 'react';
import { Compass, X } from 'lucide-react';
import {
  BOTS,
  DESIGN_THINKING_STEPS,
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dt-guide-modal-title"
    >
      <div className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        {/* Course Blue Header */}
        <div className="bg-[#0099DC] px-6 py-5 text-white flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0 mt-0.5">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 id="dt-guide-modal-title" className="text-xl font-bold tracking-tight">
                Recorrido Design Thinking + Orquestación
              </h2>
              <p className="mt-1 text-sm text-sky-50">
                Cada bot acompaña una fase del proceso creativo, junto a Nexi que conoce y coordina todo el curso.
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

        {/* Scrollable Steps List */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-3 bg-slate-50/60">
          {DESIGN_THINKING_STEPS.map((step) => {
            const isOrchestrator = step.phase === 'Conexión';
            const stepBots = BOTS.filter((b) => step.botIds.includes(b.id));

            return (
              <div
                key={step.phase}
                className={`rounded-xl border p-4 transition-colors ${
                  isOrchestrator
                    ? 'bg-sky-50/90 border-sky-200'
                    : 'bg-[#FAF7EE] border-amber-200/70'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#007CB5]">
                      <span>{step.stepLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{step.phase}</span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                      {step.description}
                    </p>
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

                {/* Quick links to the bot(s) of this step */}
                <div className="mt-3 pt-3 border-t border-slate-200/60 flex flex-wrap items-center gap-2">
                  {stepBots.map((bot) => (
                    <button
                      key={bot.id}
                      type="button"
                      onClick={() => {
                        onSelectBot(bot.id);
                        onClose();
                      }}
                      className="min-h-[36px] inline-flex items-center gap-1.5 rounded-full bg-[#0099DC] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#007CB5] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Ver ficha de {bot.name}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-slate-200 flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 py-2 rounded-lg bg-slate-900 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};

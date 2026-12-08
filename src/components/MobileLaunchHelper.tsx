import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Smartphone,
  X,
} from 'lucide-react';
import {
  getBotBrowserBypassUrl,
  resolveAssetUrl,
  type BotProfile,
} from '../data/bots';

interface MobileLaunchHelperProps {
  bot: BotProfile | null;
  onClose: () => void;
  onDismissForever: () => void;
}

export const MobileLaunchHelper: React.FC<MobileLaunchHelperProps> = ({
  bot,
  onClose,
  onDismissForever,
}) => {
  const [copied, setCopied] = useState(false);

  if (!bot) return null;

  const browserBypassUrl = getBotBrowserBypassUrl(bot.url);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bot.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/55 backdrop-blur-xs p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-launch-helper-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-[#0099DC] px-5 py-4 text-white flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0 mt-0.5">
              <Smartphone className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h2
                id="mobile-launch-helper-title"
                className="text-base font-bold leading-snug"
              >
                Abrir a {bot.name} desde el móvil
              </h2>
              <p className="mt-0.5 text-xs text-sky-50">
                Consejo para el primer acceso si usas la app en el teléfono
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ayuda de apertura en móvil"
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-white/90 hover:bg-white/15 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3 rounded-xl bg-[#FAF7EE] border border-amber-200/80 p-3">
            <img
              src={resolveAssetUrl(bot.image, import.meta.env.BASE_URL)}
              alt={`Miniatura de ${bot.name}`}
              referrerPolicy="no-referrer"
              className="w-16 h-8 rounded-md object-cover object-center bg-[#DFF0FA] border border-sky-100 shrink-0"
            />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Si tienes instalada la app de <strong className="text-slate-900">NotebookLM</strong>, la primera vez puede fallar al abrir el enlace directo. Ábrelo una vez en <strong className="text-slate-900">Chrome o Safari</strong> con tu cuenta de Google y a partir de ahí ya aparecerá también en tu app.
            </p>
          </div>

          <div className="space-y-2.5">
            <a
              href={browserBypassUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0099DC] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#007CB5] transition-colors"
            >
              <Globe className="w-4 h-4 shrink-0" />
              <span>Abrir vía navegador (1.er acceso)</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-85 shrink-0" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Enlace copiado — pégalo en Chrome o Safari</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" />
                  <span>Copiar enlace para pegar en el navegador</span>
                </>
              )}
            </button>

            <a
              href={bot.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#007CB5] hover:underline"
            >
              <span>Abrir enlace directo de NotebookLM</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onDismissForever}
              className="text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer"
            >
              No volver a mostrar este aviso
            </button>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[38px] px-4 py-1.5 rounded-lg bg-slate-900 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Ya se abrió
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

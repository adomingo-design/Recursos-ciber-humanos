import React, { useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  MessageCircle,
  Star,
} from 'lucide-react';
import {
  getBotLaunchTarget,
  resolveAssetUrl,
  type BotInteractionState,
  type BotProfile,
} from '../data/bots';
import { type InstallPlatform } from '../hooks/usePWAInstall';
import { BotProgressRing } from './BotProgressRing';

interface BotFichaCardProps {
  bot: BotProfile;
  botIndex: number;
  totalBots: number;
  isFavorite: boolean;
  interaction: BotInteractionState;
  platform: InstallPlatform;
  onToggleFavorite: (botId: string) => void;
  onLaunchBot: (botId: string) => void;
  onOpenMobileHelp: (botId: string) => void;
  onPrevBot: () => void;
  onNextBot: () => void;
}

const YellowTriangleBullet: React.FC = () => (
  <svg
    className="w-2.5 h-2.5 mt-1.5 shrink-0 text-[#EAB308]"
    viewBox="0 0 10 10"
    fill="currentColor"
    aria-hidden="true"
  >
    <polygon points="1,1 9,5 1,9" />
  </svg>
);

export const BotFichaCard: React.FC<BotFichaCardProps> = ({
  bot,
  botIndex,
  totalBots,
  isFavorite,
  interaction,
  platform,
  onToggleFavorite,
  onLaunchBot,
  onOpenMobileHelp,
  onPrevBot,
  onNextBot,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyBotUrl = async () => {
    try {
      await navigator.clipboard.writeText(bot.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const completedCount = (interaction.ficha ? 1 : 0) + (interaction.chat ? 1 : 0);
  const launchTarget = getBotLaunchTarget(bot.url, platform);

  return (
    <article
      aria-label={`Ficha de ${bot.name}`}
      className="rounded-xl bg-white shadow-[0_8px_30px_rgba(15,23,42,0.08)] border border-slate-200/80 overflow-hidden"
    >
      {/* Bot Artwork Banner Showcase (edge-to-edge full banner without side seams) */}
      <div className="bg-[#DFF0FA] border-b border-sky-100 overflow-hidden">
        <img
          src={resolveAssetUrl(bot.image, import.meta.env.BASE_URL)}
          alt={`Ilustración oficial de ${bot.name} — ${bot.tagline}`}
          referrerPolicy="no-referrer"
          className="w-full aspect-[24/9] max-h-60 object-cover object-center block"
        />
      </div>

      {/* Upper White Identity Header (mirrors screenshot layout) */}
      <div className="bg-white px-6 py-6 sm:px-9 sm:py-7 border-b border-amber-100/70">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500">
              <span>{bot.unit}</span>
              {!bot.unit.includes(bot.phase) && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Fase {bot.phase}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#007CB5] font-semibold tabular-nums">
                <BotProgressRing botName={bot.name} interaction={interaction} size="sm" />
                <span>
                  {completedCount}/2 {interaction.chat ? '(ficha y chat)' : '(ficha)'}
                </span>
              </span>
            </div>
            <h3 className="mt-1 text-3xl sm:text-4xl font-extrabold italic tracking-tight text-slate-900">
              {bot.name}
            </h3>
          </div>

          <div className="flex items-start justify-between md:justify-end gap-3 md:max-w-sm">
            <p className="text-sm font-bold italic text-slate-900 md:text-right leading-snug">
              {bot.quote}
            </p>
            <button
              type="button"
              onClick={() => onToggleFavorite(bot.id)}
              aria-label={
                isFavorite
                  ? `Quitar a ${bot.name} de favoritos`
                  : `Guardar a ${bot.name} en favoritos`
              }
              aria-pressed={isFavorite}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-amber-500 hover:border-amber-200 transition-colors shrink-0 cursor-pointer"
            >
              <Star
                className={`w-4 h-4 ${
                  isFavorite ? 'text-amber-500 fill-amber-400' : ''
                }`}
              />
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-2 text-[15px] sm:text-base italic leading-relaxed text-slate-700 max-w-3xl">
          <p>{bot.greeting}</p>
          <p>
            Mi especialidad es {bot.specialty}
          </p>
        </div>
      </div>

      {/* Lower Warm Cream 2x2 Ficha Grid (mirrors screenshot #FAF7EE aesthetic) */}
      <div className="bg-[#FAF7EE] px-6 py-7 sm:px-9 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
          {/* Personalidad */}
          <section aria-labelledby={`${bot.id}-personalidad`}>
            <h4
              id={`${bot.id}-personalidad`}
              className="text-lg font-bold text-[#0099DC]"
            >
              Personalidad
            </h4>
            <ul className="mt-2.5 space-y-1.5 text-[15px] text-slate-700">
              {bot.personality.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <YellowTriangleBullet />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Power Skills destacadas */}
          <section aria-labelledby={`${bot.id}-skills`}>
            <h4
              id={`${bot.id}-skills`}
              className="text-lg font-bold text-[#0099DC]"
            >
              Power Skills destacadas
            </h4>
            <ul className="mt-2.5 space-y-1.5 text-[15px] text-slate-700">
              {bot.powerSkills.map((skill) => (
                <li key={skill} className="flex items-start gap-2.5">
                  <YellowTriangleBullet />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Profesión */}
          <section aria-labelledby={`${bot.id}-profesion`}>
            <h4
              id={`${bot.id}-profesion`}
              className="text-lg font-bold text-[#0099DC]"
            >
              Profesión
            </h4>
            <p className="mt-2 text-[15px] font-semibold text-slate-900">
              {bot.professionTitle}
            </p>
            <p className="mt-1.5 text-[14.5px] italic leading-relaxed text-slate-700">
              {bot.professionDescription}
            </p>
          </section>

          {/* Hobbies */}
          <section aria-labelledby={`${bot.id}-hobbies`}>
            <h4
              id={`${bot.id}-hobbies`}
              className="text-lg font-bold text-[#0099DC]"
            >
              Hobbies
            </h4>
            <ul className="mt-2.5 space-y-1.5 text-[15px] text-slate-700">
              {bot.hobbies.map((hobby) => (
                <li key={hobby} className="flex items-start gap-2.5">
                  <YellowTriangleBullet />
                  <span>{hobby}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Bottom Card Controls & Signature "Hablar con [Bot]" CTA */}
        <div className="mt-8 pt-6 border-t border-amber-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrevBot}
              aria-label="Bot anterior"
              className="min-h-[42px] inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              Anterior
            </button>
            <span className="px-2 text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
              {botIndex + 1} / {totalBots}
            </span>
            <button
              type="button"
              onClick={onNextBot}
              aria-label="Siguiente bot"
              className="min-h-[42px] inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              Siguiente
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenMobileHelp(bot.id)}
              className="min-h-[40px] px-2 text-xs font-semibold text-[#007CB5] hover:underline cursor-pointer whitespace-nowrap"
            >
              ¿No abre en el móvil?
            </button>

            <button
              type="button"
              onClick={handleCopyBotUrl}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Enlace copiado
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copiar enlace
                </>
              )}
            </button>

            <a
              href={launchTarget.href}
              target={launchTarget.openInNewTab ? '_blank' : undefined}
              rel={launchTarget.openInNewTab ? 'noopener noreferrer' : undefined}
              onClick={() => onLaunchBot(bot.id)}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0099DC] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#007CB5] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>Hablar con {bot.name}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-85" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

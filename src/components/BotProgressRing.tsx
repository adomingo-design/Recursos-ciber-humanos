import React from 'react';
import { Check } from 'lucide-react';
import type { BotInteractionState } from '../data/bots';

interface BotProgressRingProps {
  botName: string;
  interaction: BotInteractionState;
  size?: 'sm' | 'md';
}

export const BotProgressRing: React.FC<BotProgressRingProps> = ({
  botName,
  interaction,
  size = 'md',
}) => {
  const completedCount =
    (interaction.ficha ? 1 : 0) + (interaction.chat ? 1 : 0);

  const label =
    completedCount === 2
      ? `${botName}: 2 de 2 acciones completadas (ficha y conversación)`
      : completedCount === 1
      ? `${botName}: 1 de 2 acciones completadas (${
          interaction.ficha ? 'ficha consultada' : 'conversación abierta'
        })`
      : `${botName}: 0 de 2 acciones completadas`;

  const boxSize = size === 'sm' ? 'w-5 h-5' : 'w-[22px] h-[22px]';

  if (completedCount === 2) {
    return (
      <span
        role="img"
        aria-label={label}
        title={label}
        className={`${boxSize} rounded-full bg-[#0099DC] text-white flex items-center justify-center shrink-0`}
      >
        <Check className="w-3 h-3 stroke-[2.75]" />
      </span>
    );
  }

  // 0/2 (empty ring) or 1/2 (50% shaded arc + soft fill)
  const radius = 8;
  const circumference = 2 * Math.PI * radius;
  const dashOffset =
    completedCount === 1 ? circumference * 0.5 : circumference;

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={`${boxSize} inline-flex items-center justify-center shrink-0`}
    >
      <svg viewBox="0 0 22 22" className="w-full h-full -rotate-90" aria-hidden="true">
        {completedCount === 1 && (
          <circle
            cx="11"
            cy="11"
            r={radius}
            fill="#E0F2FE"
          />
        )}
        <circle
          cx="11"
          cy="11"
          r={radius}
          fill={completedCount === 1 ? 'none' : 'none'}
          stroke="#CBD5E1"
          strokeWidth="2.5"
        />
        {completedCount === 1 && (
          <circle
            cx="11"
            cy="11"
            r={radius}
            fill="none"
            stroke="#0099DC"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        )}
      </svg>
    </span>
  );
};

import React, { useState } from 'react';
import { Check, Copy, Download, Monitor, Share, Smartphone, X } from 'lucide-react';
import type { InstallPlatform } from '../hooks/usePWAInstall';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlatform: InstallPlatform;
  canPromptNatively: boolean;
  onNativeInstall: () => Promise<boolean>;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  isOpen,
  onClose,
  initialPlatform,
  canPromptNatively,
  onNativeInstall,
}) => {
  const [activeTab, setActiveTab] = useState<InstallPlatform>(initialPlatform);
  const [copiedUrl, setCopiedUrl] = useState(false);

  if (!isOpen) return null;

  const appUrl = typeof window !== 'undefined' ? window.location.origin : '';

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  const handleNativeClick = async () => {
    const accepted = await onNativeInstall();
    if (accepted) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-[#0099DC] px-6 py-5 text-white flex items-start justify-between gap-4">
          <div>
            <h2 id="pwa-install-modal-title" className="text-xl font-bold tracking-tight">
              Instalar Recursos Ciberhumanos
            </h2>
            <p className="mt-1 text-sm text-sky-50">
              Lleva los 7 bots del curso en la pantalla de inicio de tu móvil o escritorio.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía de instalación"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-white/90 hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {canPromptNatively && (
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#072B57]">
                  Tu navegador permite instalación directa
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Pulsa el botón para añadir el acceso directo al instante.
                </p>
              </div>
              <button
                type="button"
                onClick={handleNativeClick}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0099DC] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#007CB5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Instalar ahora
              </button>
            </div>
          )}

          {/* Platform selector tabs */}
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'android'}
              onClick={() => setActiveTab('android')}
              className={`min-h-[40px] flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'android'
                  ? 'bg-white text-[#072B57] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Android
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ios'}
              onClick={() => setActiveTab('ios')}
              className={`min-h-[40px] flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'ios'
                  ? 'bg-white text-[#072B57] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Share className="w-3.5 h-3.5" />
              iPhone / iPad
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'desktop'}
              onClick={() => setActiveTab('desktop')}
              className={`min-h-[40px] flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'desktop'
                  ? 'bg-white text-[#072B57] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              Escritorio
            </button>
          </div>

          {/* Step-by-step instructions */}
          <div className="rounded-xl bg-[#FAF7EE] border border-amber-200/70 p-4 text-sm text-slate-700 space-y-3">
            {activeTab === 'android' && (
              <ol className="space-y-2.5 list-decimal list-inside">
                <li>
                  Abre esta página en <strong className="text-slate-900">Google Chrome</strong> o Edge.
                </li>
                <li>
                  Pulsa el menú <strong className="text-slate-900">⋮</strong> en la esquina superior derecha.
                </li>
                <li>
                  Selecciona <strong className="text-slate-900">Añadir a pantalla de inicio</strong> o{' '}
                  <strong className="text-slate-900">Instalar aplicación</strong> y confirma.
                </li>
              </ol>
            )}

            {activeTab === 'ios' && (
              <ol className="space-y-2.5 list-decimal list-inside">
                <li>
                  Abre esta dirección en <strong className="text-slate-900">Safari</strong> (iPhone o iPad).
                </li>
                <li>
                  Pulsa el botón <strong className="text-slate-900">Compartir</strong> (cuadrado con flecha hacia arriba).
                </li>
                <li>
                  Desliza hacia abajo y toca <strong className="text-slate-900">Añadir a pantalla de inicio</strong>.
                </li>
              </ol>
            )}

            {activeTab === 'desktop' && (
              <ol className="space-y-2.5 list-decimal list-inside">
                <li>
                  Abre esta página en <strong className="text-slate-900">Chrome</strong> o{' '}
                  <strong className="text-slate-900">Microsoft Edge</strong>.
                </li>
                <li>
                  Haz clic en el icono de <strong className="text-slate-900">Instalar aplicación</strong>{' '}
                  a la derecha de la barra de direcciones (o menú ⋮ → Guardar y compartir → Instalar).
                </li>
                <li>
                  Se creará un acceso directo a <strong className="text-slate-900">Recursos Ciberhumanos</strong> en tu escritorio o menú de aplicaciones.
                </li>
              </ol>
            )}
          </div>

          {/* Copy URL helper for sharing / opening outside embedded frames */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-1 border-t border-slate-100">
            <span className="text-xs text-slate-500 truncate">
              Enlace de la PWA: <strong className="text-slate-700 font-medium">{appUrl}</strong>
            </span>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedUrl ? (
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
          </div>
        </div>
      </div>
    </div>
  );
};

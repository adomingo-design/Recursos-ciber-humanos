import type { BotProfile } from '../data/bots';
import type { InstallPlatform } from '../hooks/usePWAInstall';

export type ActivityEventType = 'conexion' | 'hablar';

export interface ActivityLogPayload {
  timestamp: string;
  localDateTime: string;
  event: ActivityEventType;
  botId: string;
  botName: string;
  botPhase: string;
  viewMode: 'grid' | 'ficha';
  platform: InstallPlatform;
  isStandalone: boolean;
  visitorId: string;
  sessionId: string;
}

const STORAGE_VISITOR_KEY = 'rc_anon_visitor_v1';
const STORAGE_SESSION_ID_KEY = 'rc_anon_session_id_v1';
const STORAGE_SESSION_LOGGED_KEY = 'rc_session_logged_v1';

// Configured Google Apps Script Web App endpoint (/exec) for silent Sheets logging;
// can still be overridden via VITE_SHEETS_WEBHOOK_URL at build time.
export const DEFAULT_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbxbQQEm5YKS6aRqZJmzZ2TMDSmARWmAVx6KN75apNe43EQxziDA5e2wnp2cIE5NakbJ/exec';

export function getSheetsWebhookUrl(): string {
  const fromEnv =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_SHEETS_WEBHOOK_URL
      : undefined;
  const trimmedEnv = typeof fromEnv === 'string' ? fromEnv.trim() : '';
  const candidate = (trimmedEnv || DEFAULT_SHEETS_WEBHOOK_URL).trim();
  if (!candidate) return '';
  return /^https:\/\/.+/i.test(candidate) ? candidate : '';
}

function createAnonymousId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getOrCreateStorageId(
  storage: Pick<Storage, 'getItem' | 'setItem'> | undefined,
  key: string
): string {
  if (!storage) return createAnonymousId();
  try {
    const existing = storage.getItem(key);
    if (existing && existing.trim()) return existing;
    const generated = createAnonymousId();
    storage.setItem(key, generated);
    return generated;
  } catch {
    return createAnonymousId();
  }
}

export function formatLocalDateTime(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('es-ES', {
      dateStyle: 'short',
      timeStyle: 'medium',
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

export function buildActivityLogPayload(params: {
  event: ActivityEventType;
  bot?: Pick<BotProfile, 'id' | 'name' | 'phase'> | null;
  viewMode: 'grid' | 'ficha';
  platform: InstallPlatform;
  isStandalone: boolean;
  visitorId: string;
  sessionId: string;
  now?: Date;
}): ActivityLogPayload {
  const date = params.now ?? new Date();
  return {
    timestamp: date.toISOString(),
    localDateTime: formatLocalDateTime(date),
    event: params.event,
    botId: params.bot?.id ?? '',
    botName: params.bot?.name ?? '',
    botPhase: params.bot?.phase ?? '',
    viewMode: params.viewMode,
    platform: params.platform,
    isStandalone: params.isStandalone,
    visitorId: params.visitorId,
    sessionId: params.sessionId,
  };
}

export interface LogTransport {
  sendBeacon?: (url: string, data: Blob | string) => boolean;
  fetchFn?: typeof fetch;
  isOnline?: boolean;
}

export function sendActivityLog(
  payload: ActivityLogPayload,
  endpointUrl: string = getSheetsWebhookUrl(),
  transport?: LogTransport
): boolean {
  if (!endpointUrl) return false;
  const isOnline =
    transport?.isOnline ??
    (typeof navigator !== 'undefined' ? navigator.onLine : true);
  if (!isOnline) return false;

  const body = JSON.stringify(payload);

  try {
    const beaconFn =
      transport?.sendBeacon ??
      (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function'
        ? navigator.sendBeacon.bind(navigator)
        : undefined);

    if (beaconFn) {
      const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
      const queued = beaconFn(endpointUrl, blob);
      if (queued) return true;
    }

    const fetchImpl =
      transport?.fetchFn ?? (typeof fetch === 'function' ? fetch : undefined);
    if (fetchImpl) {
      void fetchImpl(endpointUrl, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body,
      }).catch(() => {});
      return true;
    }
  } catch {
    return false;
  }

  return false;
}

export function logConnectionOncePerSession(
  params: {
    platform: InstallPlatform;
    isStandalone: boolean;
    viewMode: 'grid' | 'ficha';
  },
  options?: {
    endpointUrl?: string;
    localStorageRef?: Pick<Storage, 'getItem' | 'setItem'>;
    sessionStorageRef?: Pick<Storage, 'getItem' | 'setItem'>;
    transport?: LogTransport;
  }
): boolean {
  const endpointUrl = options?.endpointUrl ?? getSheetsWebhookUrl();
  if (!endpointUrl) return false;

  const sessionStore =
    options?.sessionStorageRef ??
    (typeof sessionStorage !== 'undefined' ? sessionStorage : undefined);
  const localStore =
    options?.localStorageRef ??
    (typeof localStorage !== 'undefined' ? localStorage : undefined);

  try {
    if (sessionStore?.getItem(STORAGE_SESSION_LOGGED_KEY) === '1') {
      return false;
    }
    sessionStore?.setItem(STORAGE_SESSION_LOGGED_KEY, '1');
  } catch {
    // Proceed cleanly even if sessionStorage is restricted
  }

  const visitorId = getOrCreateStorageId(localStore, STORAGE_VISITOR_KEY);
  const sessionId = getOrCreateStorageId(sessionStore, STORAGE_SESSION_ID_KEY);
  const payload = buildActivityLogPayload({
    event: 'conexion',
    bot: null,
    viewMode: params.viewMode,
    platform: params.platform,
    isStandalone: params.isStandalone,
    visitorId,
    sessionId,
  });

  return sendActivityLog(payload, endpointUrl, options?.transport);
}

export function logHablarClick(
  params: {
    bot: Pick<BotProfile, 'id' | 'name' | 'phase'>;
    platform: InstallPlatform;
    isStandalone: boolean;
    viewMode: 'grid' | 'ficha';
  },
  options?: {
    endpointUrl?: string;
    localStorageRef?: Pick<Storage, 'getItem' | 'setItem'>;
    sessionStorageRef?: Pick<Storage, 'getItem' | 'setItem'>;
    transport?: LogTransport;
  }
): boolean {
  const endpointUrl = options?.endpointUrl ?? getSheetsWebhookUrl();
  if (!endpointUrl) return false;

  const sessionStore =
    options?.sessionStorageRef ??
    (typeof sessionStorage !== 'undefined' ? sessionStorage : undefined);
  const localStore =
    options?.localStorageRef ??
    (typeof localStorage !== 'undefined' ? localStorage : undefined);

  const visitorId = getOrCreateStorageId(localStore, STORAGE_VISITOR_KEY);
  const sessionId = getOrCreateStorageId(sessionStore, STORAGE_SESSION_ID_KEY);
  const payload = buildActivityLogPayload({
    event: 'hablar',
    bot: params.bot,
    viewMode: params.viewMode,
    platform: params.platform,
    isStandalone: params.isStandalone,
    visitorId,
    sessionId,
  });

  return sendActivityLog(payload, endpointUrl, options?.transport);
}

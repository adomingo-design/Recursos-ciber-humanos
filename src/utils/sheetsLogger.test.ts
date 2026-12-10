import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SHEETS_WEBHOOK_URL,
  buildActivityLogPayload,
  getSheetsWebhookUrl,
  logConnectionOncePerSession,
  logHablarClick,
  sendActivityLog,
} from './sheetsLogger';

function createMemoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem(key: string) {
      return data.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      data.set(key, value);
    },
  };
}

test('buildActivityLogPayload constructs valid conexion and hablar payloads', () => {
  const now = new Date('2026-12-10T10:15:30.000Z');
  const connectPayload = buildActivityLogPayload({
    event: 'conexion',
    bot: null,
    viewMode: 'grid',
    platform: 'android',
    isStandalone: true,
    visitorId: 'visitor-1',
    sessionId: 'session-1',
    now,
  });

  assert.equal(connectPayload.timestamp, '2026-12-10T10:15:30.000Z');
  assert.equal(connectPayload.event, 'conexion');
  assert.equal(connectPayload.botId, '');
  assert.equal(connectPayload.botName, '');
  assert.equal(connectPayload.platform, 'android');
  assert.equal(connectPayload.isStandalone, true);

  const clickPayload = buildActivityLogPayload({
    event: 'hablar',
    bot: { id: 'creati-alpha', name: 'Creati Alpha', phase: 'Idear' },
    viewMode: 'ficha',
    platform: 'ios',
    isStandalone: false,
    visitorId: 'visitor-1',
    sessionId: 'session-1',
    now,
  });

  assert.equal(clickPayload.event, 'hablar');
  assert.equal(clickPayload.botId, 'creati-alpha');
  assert.equal(clickPayload.botName, 'Creati Alpha');
  assert.equal(clickPayload.botPhase, 'Idear');
  assert.equal(clickPayload.viewMode, 'ficha');
});

test('sendActivityLog uses sendBeacon with text/plain or falls back to no-cors fetch and ignores missing endpoints', async () => {
  const payload = buildActivityLogPayload({
    event: 'hablar',
    bot: { id: 'nexi', name: 'Nexi', phase: 'Conexión' },
    viewMode: 'grid',
    platform: 'desktop',
    isStandalone: false,
    visitorId: 'v1',
    sessionId: 's1',
  });

  // No endpoint -> safe no-op
  assert.equal(sendActivityLog(payload, ''), false);
  // Offline -> safe no-op
  assert.equal(
    sendActivityLog(payload, 'https://script.google.com/macros/s/test/exec', {
      isOnline: false,
    }),
    false
  );

  // Beacon path
  let beaconUrl = '';
  let beaconBlobType = '';
  const beaconOk = sendActivityLog(
    payload,
    'https://script.google.com/macros/s/test/exec',
    {
      isOnline: true,
      sendBeacon: (url, data) => {
        beaconUrl = url;
        beaconBlobType = data instanceof Blob ? data.type : '';
        return true;
      },
    }
  );
  assert.equal(beaconOk, true);
  assert.equal(beaconUrl, 'https://script.google.com/macros/s/test/exec');
  assert.equal(beaconBlobType, 'text/plain;charset=utf-8');

  // Fallback to fetch when sendBeacon returns false
  let fetchCalledWith: { url: string; mode?: RequestMode; keepalive?: boolean } | null = null;
  const fetchOk = sendActivityLog(
    payload,
    'https://script.google.com/macros/s/test/exec',
    {
      isOnline: true,
      sendBeacon: () => false,
      fetchFn: async (input, init) => {
        fetchCalledWith = {
          url: String(input),
          mode: init?.mode,
          keepalive: init?.keepalive,
        };
        return new Response(null, { status: 200 });
      },
    }
  );
  assert.equal(fetchOk, true);
  assert.deepEqual(fetchCalledWith, {
    url: 'https://script.google.com/macros/s/test/exec',
    mode: 'no-cors',
    keepalive: true,
  });
});

test('logConnectionOncePerSession deduplicates connection events within the same session while logHablarClick records every click', async () => {
  const localMem = createMemoryStorage();
  const sessionMem = createMemoryStorage();
  const sentPayloads: string[] = [];

  const transport = {
    isOnline: true,
    sendBeacon: (_url: string, data: Blob | string) => {
      sentPayloads.push(data instanceof Blob ? 'blob' : String(data));
      return true;
    },
  };
  const endpointUrl = 'https://script.google.com/macros/s/test/exec';

  assert.equal(
    logConnectionOncePerSession(
      { platform: 'android', isStandalone: true, viewMode: 'grid' },
      { endpointUrl, localStorageRef: localMem, sessionStorageRef: sessionMem, transport }
    ),
    true
  );
  // Second call in same session is ignored
  assert.equal(
    logConnectionOncePerSession(
      { platform: 'android', isStandalone: true, viewMode: 'grid' },
      { endpointUrl, localStorageRef: localMem, sessionStorageRef: sessionMem, transport }
    ),
    false
  );
  // Clicks log every time
  assert.equal(
    logHablarClick(
      {
        bot: { id: 'empati', name: 'Empati', phase: 'Empatizar' },
        platform: 'android',
        isStandalone: true,
        viewMode: 'grid',
      },
      { endpointUrl, localStorageRef: localMem, sessionStorageRef: sessionMem, transport }
    ),
    true
  );
  assert.equal(sentPayloads.length, 2);
});

test('getSheetsWebhookUrl resolves configured Google Apps Script endpoint', () => {
  assert.equal(
    DEFAULT_SHEETS_WEBHOOK_URL,
    'https://script.google.com/macros/s/AKfycbxbQQEm5YKS6aRqZJmzZ2TMDSmARWmAVx6KN75apNe43EQxziDA5e2wnp2cIE5NakbJ/exec'
  );
  assert.equal(getSheetsWebhookUrl(), DEFAULT_SHEETS_WEBHOOK_URL);
});

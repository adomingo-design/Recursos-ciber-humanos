import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BOTS,
  DESIGN_THINKING_OVERVIEW,
  DESIGN_THINKING_STEPS,
  calculateCourseProgress,
  filterBots,
  getAndroidChromeIntentUrl,
  getBotBrowserBypassUrl,
  getBotById,
  getBotInteraction,
  getBotLaunchTarget,
  getBotLaunchUrl,
  getBotServiceLoginUrl,
  markBotAction,
  migrateLegacyVisitedIds,
  resolveAssetUrl,
  toggleBotInList,
  type BotProgressMap,
} from './bots';

test('catalog contains all 7 expected course bots with unique IDs and valid NotebookLM URLs', () => {
  assert.equal(BOTS.length, 7);
  const expectedNames = [
    'Nexi',
    'Empati',
    'Clariti',
    'Creati Alpha',
    'Creati Beta',
    'Meikeri',
    'Harmoni',
  ];
  assert.deepEqual(
    BOTS.map((b) => b.name),
    expectedNames
  );

  const ids = new Set(BOTS.map((b) => b.id));
  assert.equal(ids.size, 7);

  for (const bot of BOTS) {
    assert.match(
      bot.url,
      /^https:\/\/notebook\.google\.com\/notebook\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/preview$/,
      `Invalid URL for ${bot.name}: ${bot.url}`
    );
    assert.ok(bot.personality.length >= 3, `${bot.name} needs personality traits`);
    assert.ok(bot.powerSkills.length >= 4, `${bot.name} needs power skills`);
    assert.ok(bot.hobbies.length >= 3, `${bot.name} needs hobbies`);
    assert.ok(bot.professionTitle.length > 0);
    assert.ok(bot.professionDescription.length > 20);

    const diskPath = path.resolve(process.cwd(), 'public', bot.image.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing image asset on disk: ${diskPath}`);
  }
});

test('getBotById returns requested bot or falls back to first bot', () => {
  assert.equal(getBotById('harmoni').name, 'Harmoni');
  assert.equal(getBotById('creati-alpha').name, 'Creati Alpha');
  assert.equal(
    getBotById('creati-alpha').url,
    'https://notebook.google.com/notebook/2b6737a1-f9b3-4ec7-b04d-aedc6f1d8e0e/preview'
  );
  assert.equal(getBotById('unknown-id').name, 'Nexi');
});

test('filterBots filters by phase and search query', () => {
  const idear = filterBots(BOTS, 'Idear', '');
  assert.deepEqual(
    idear.map((b) => b.name),
    ['Creati Alpha', 'Creati Beta']
  );

  const queryMatch = filterBots(BOTS, 'Todos', 'sostenibles');
  assert.deepEqual(
    queryMatch.map((b) => b.name),
    ['Harmoni']
  );

  const emptyMatch = filterBots(BOTS, 'Prototipar', 'metaverso');
  assert.equal(emptyMatch.length, 0);
});

test('calculateCourseProgress computes accurate percentage across 14 total actions (ficha + chat per bot)', () => {
  assert.equal(calculateCourseProgress({}), 0);

  let progress: BotProgressMap = {};
  progress = markBotAction(progress, 'nexi', 'ficha');
  assert.equal(calculateCourseProgress(progress), 7); // 1/14 = 7.14%

  progress = markBotAction(progress, 'nexi', 'chat');
  assert.equal(calculateCourseProgress(progress), 14); // 2/14 = 14.28%

  // Invalid or duplicate actions do not inflate progress
  progress = markBotAction(progress, 'nexi', 'ficha');
  progress = markBotAction(progress, 'unknown-bot', 'chat');
  assert.equal(calculateCourseProgress(progress), 14);

  const allDone = migrateLegacyVisitedIds(BOTS.map((b) => b.id));
  assert.equal(calculateCourseProgress(allDone), 100);
});

test('getBotInteraction, markBotAction, and toggleBotInList update state immutably', () => {
  const initial: BotProgressMap = {};
  assert.deepEqual(getBotInteraction(initial, 'harmoni'), {
    ficha: false,
    chat: false,
  });

  const step1 = markBotAction(initial, 'harmoni', 'ficha');
  assert.deepEqual(getBotInteraction(step1, 'harmoni'), {
    ficha: true,
    chat: false,
  });
  assert.equal(markBotAction(step1, 'harmoni', 'ficha'), step1);

  const step2 = markBotAction(step1, 'harmoni', 'chat');
  assert.deepEqual(getBotInteraction(step2, 'harmoni'), {
    ficha: true,
    chat: true,
  });

  const favs1 = toggleBotInList([], 'empati');
  assert.deepEqual(favs1, ['empati']);
  const favs2 = toggleBotInList(favs1, 'empati');
  assert.deepEqual(favs2, []);
});

test('resolveAssetUrl builds valid paths for root and GitHub Pages subpaths', () => {
  assert.equal(resolveAssetUrl('/pwa-192x192.png', '/'), '/pwa-192x192.png');
  assert.equal(
    resolveAssetUrl('/assets/aistudio/bot.jpeg', '/recursos-ciberhumanos/'),
    '/recursos-ciberhumanos/assets/aistudio/bot.jpeg'
  );
  assert.equal(
    resolveAssetUrl('pwa-192x192.png', '/recursos-ciberhumanos'),
    '/recursos-ciberhumanos/pwa-192x192.png'
  );
});

test('DESIGN_THINKING_STEPS covers Nexi orchestration plus all 5 phases, objectives, key tools, and 7 bots', () => {
  assert.ok(DESIGN_THINKING_OVERVIEW.whatIsDescription.length > 40);
  assert.equal(DESIGN_THINKING_STEPS.length, 6);
  const coveredBotIds = new Set(DESIGN_THINKING_STEPS.flatMap((s) => s.botIds));
  assert.equal(coveredBotIds.size, 7);
  for (const bot of BOTS) {
    assert.ok(coveredBotIds.has(bot.id), `Missing ${bot.id} in DESIGN_THINKING_STEPS`);
  }
  for (const step of DESIGN_THINKING_STEPS) {
    assert.ok(step.objective.length > 20, `${step.phase} needs objective`);
    assert.ok(step.keyTool.length > 3, `${step.phase} needs keyTool`);
    assert.ok(step.keyToolHint.length > 15, `${step.phase} needs keyToolHint`);
  }
  const empatizar = DESIGN_THINKING_STEPS.find((s) => s.phase === 'Empatizar');
  assert.equal(empatizar?.keyTool, 'Mapa de empatía');
});

test('platform-aware browser bypass targets Chrome intent on Android, AccountChooser on iOS, and ServiceLogin on desktop', () => {
  const sampleUrl = BOTS[0].url;
  const bypassUrl = getBotBrowserBypassUrl(sampleUrl);
  assert.ok(bypassUrl.startsWith('https://accounts.google.com/AccountChooser?continue='));
  assert.ok(bypassUrl.includes(encodeURIComponent(sampleUrl)));

  const serviceLoginUrl = getBotServiceLoginUrl(sampleUrl);
  assert.ok(serviceLoginUrl.startsWith('https://accounts.google.com/ServiceLogin?continue='));
  assert.ok(serviceLoginUrl.includes(encodeURIComponent(sampleUrl)));

  const androidIntent = getAndroidChromeIntentUrl(sampleUrl);
  assert.ok(androidIntent.startsWith('intent://notebook.google.com/notebook/'));
  assert.ok(androidIntent.includes('#Intent;scheme=https;package=com.android.chrome;'));
  assert.ok(androidIntent.includes(`S.browser_fallback_url=${encodeURIComponent(bypassUrl)};end;`));

  const androidTarget = getBotLaunchTarget(sampleUrl, 'android');
  assert.equal(androidTarget.href, androidIntent);
  assert.equal(androidTarget.openInNewTab, false);

  const iosTarget = getBotLaunchTarget(sampleUrl, 'ios');
  assert.equal(iosTarget.href, bypassUrl);
  assert.equal(iosTarget.openInNewTab, true);

  const desktopTarget = getBotLaunchTarget(sampleUrl, 'desktop');
  assert.equal(desktopTarget.href, serviceLoginUrl);
  assert.equal(desktopTarget.openInNewTab, true);

  assert.equal(
    getBotLaunchUrl(sampleUrl, { platform: 'android', hasOpenedBefore: false }),
    androidIntent
  );
  assert.equal(
    getBotLaunchUrl(sampleUrl, { platform: 'ios', hasOpenedBefore: true }),
    bypassUrl
  );
  assert.equal(
    getBotLaunchUrl(sampleUrl, { platform: 'desktop', hasOpenedBefore: false }),
    serviceLoginUrl
  );
});

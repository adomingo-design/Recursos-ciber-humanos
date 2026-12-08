import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BOTS,
  DESIGN_THINKING_STEPS,
  calculateCourseProgress,
  filterBots,
  getBotById,
  markBotVisited,
  resolveAssetUrl,
  toggleBotInList,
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
    assert.ok(
      bot.url.startsWith('https://notebook.google.com/notebook/') &&
        bot.url.endsWith('/preview'),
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

test('calculateCourseProgress computes accurate percentage ignoring invalid or duplicate IDs', () => {
  assert.equal(calculateCourseProgress([]), 0);
  assert.equal(calculateCourseProgress(['nexi', 'nexi', 'invalid']), 14);
  assert.equal(
    calculateCourseProgress([
      'nexi',
      'empati',
      'clariti',
      'creati-alpha',
      'creati-beta',
      'meikeri',
      'harmoni',
    ]),
    100
  );
});

test('markBotVisited and toggleBotInList update arrays immutably', () => {
  const visited = markBotVisited(['nexi'], 'harmoni');
  assert.deepEqual(visited, ['nexi', 'harmoni']);
  assert.deepEqual(markBotVisited(visited, 'harmoni'), ['nexi', 'harmoni']);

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

test('DESIGN_THINKING_STEPS covers Nexi orchestration plus all 5 phases and 7 bots', () => {
  assert.equal(DESIGN_THINKING_STEPS.length, 6);
  const coveredBotIds = new Set(DESIGN_THINKING_STEPS.flatMap((s) => s.botIds));
  assert.equal(coveredBotIds.size, 7);
  for (const bot of BOTS) {
    assert.ok(coveredBotIds.has(bot.id), `Missing ${bot.id} in DESIGN_THINKING_STEPS`);
  }
});

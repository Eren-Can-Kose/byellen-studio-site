const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { pickLang, t, STRINGS } = require('../js/i18n.js');
const { GAMES, storeLinks, gameCopy, liveGames, upcomingGames, featuredGame } = require('../js/games.js');

test('gameCopy: game missing a language falls back to EN instead of crashing', () => {
  const g = { en: { name: 'Only EN' } };
  assert.equal(gameCopy(g, 'tr').name, 'Only EN');
  assert.equal(gameCopy({ en: { name: 'A' }, tr: { name: 'B' } }, 'tr').name, 'B');
});

test('pickLang: valid stored choice wins', () => {
  assert.equal(pickLang('tr', ['en-US']), 'tr');
  assert.equal(pickLang('en', ['tr-TR']), 'en');
});

test('pickLang: no stored choice follows browser', () => {
  assert.equal(pickLang(null, ['tr-TR']), 'tr');
  assert.equal(pickLang(null, ['de-DE']), 'en');
  assert.equal(pickLang(null, []), 'en');
});

test('pickLang: garbage stored value falls back to browser rule', () => {
  assert.equal(pickLang('de', ['tr']), 'tr');
  assert.equal(pickLang('', ['en']), 'en');
});

test('t: missing TR key falls back to EN, unknown key to the key itself', () => {
  STRINGS.en.__test_only_en = 'Only English';
  assert.equal(t('tr', '__test_only_en'), 'Only English');
  assert.equal(t('tr', '__nope__'), '__nope__');
  delete STRINGS.en.__test_only_en;
});

test('every EN string key has a TR translation and vice versa', () => {
  for (const key of Object.keys(STRINGS.en)) {
    assert.ok(STRINGS.tr[key], `missing tr: ${key}`);
  }
  for (const key of Object.keys(STRINGS.tr)) {
    assert.ok(STRINGS.en[key], `missing en: ${key}`);
  }
});

test('storeLinks: empty links produce no buttons', () => {
  assert.deepEqual(storeLinks({ links: { googlePlay: '', appStore: '' } }), []);
  assert.deepEqual(
    storeLinks({ links: { googlePlay: 'https://play.google.com/x', appStore: '' } }),
    [{ store: 'googlePlay', url: 'https://play.google.com/x' }]
  );
});

test('liveGames, upcomingGames and featuredGame filter statuses cleanly', () => {
  const sample = [
    { id: 'a', status: 'live' },
    { id: 'b', status: 'live', featured: true },
    { id: 'c', status: 'upcoming' }
  ];
  assert.deepEqual(liveGames(sample).map(g => g.id), ['a', 'b']);
  assert.deepEqual(upcomingGames(sample).map(g => g.id), ['c']);
  assert.equal(featuredGame(sample).id, 'b');
  assert.equal(featuredGame([{ id: 'x', status: 'live' }]).id, 'x');
});

test('every game has names, taglines, highlights and existing local art assets', () => {
  const root = path.resolve(__dirname, '..');
  assert.ok(GAMES.length >= 2);
  assert.ok(upcomingGames(GAMES).some(g => g.id === 'lane-heroes'), 'lane-heroes should be listed in upcoming games');
  for (const g of GAMES) {
    if (g.icon) assert.ok(fs.existsSync(path.join(root, g.icon)), `missing icon: ${g.icon}`);
    if (g.cover) assert.ok(fs.existsSync(path.join(root, g.cover)), `missing cover: ${g.cover}`);
    for (const shot of g.shots || []) {
      assert.ok(fs.existsSync(path.join(root, shot)), `missing shot: ${shot}`);
    }
    for (const lang of ['en', 'tr']) {
      assert.ok(g[lang] && g[lang].name, `${g.id} ${lang}.name`);
      assert.ok(g[lang].tagline, `${g.id} ${lang}.tagline`);
      assert.ok(Array.isArray(g[lang].highlights) && g[lang].highlights.length >= 3, `${g.id} ${lang}.highlights`);
    }
  }
});

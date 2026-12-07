const test = require('node:test');
const assert = require('node:assert/strict');
const { pickLang, t, STRINGS, parseStory } = require('../js/i18n.js');

test('parseStory: [box] and {glow} markers become typed parts', () => {
  assert.deepEqual(parseStory('We make [mobile games] that feel {so good}.'), [
    { text: 'We make ', kind: 'plain' },
    { text: 'mobile games', kind: 'box' },
    { text: ' that feel ', kind: 'plain' },
    { text: 'so good', kind: 'glow' },
    { text: '.', kind: 'plain' }
  ]);
  assert.deepEqual(parseStory('plain only'), [{ text: 'plain only', kind: 'plain' }]);
});

test('story strings in both languages contain one box and one glow part', () => {
  for (const lang of ['en', 'tr']) {
    const kinds = parseStory(STRINGS[lang].story).map(p => p.kind);
    assert.equal(kinds.filter(k => k === 'box').length, 1, lang);
    assert.equal(kinds.filter(k => k === 'glow').length, 1, lang);
  }
});
const { GAMES, storeLinks, gameCopy } = require('../js/games.js');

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

test('every EN string key has a TR translation', () => {
  for (const key of Object.keys(STRINGS.en)) {
    assert.ok(STRINGS.tr[key], `missing tr: ${key}`);
  }
});

test('storeLinks: empty links produce no buttons', () => {
  assert.deepEqual(storeLinks({ links: { googlePlay: '', appStore: '' } }), []);
  assert.deepEqual(
    storeLinks({ links: { googlePlay: 'https://play.google.com/x', appStore: '' } }),
    [{ store: 'googlePlay', url: 'https://play.google.com/x' }]
  );
});

test('every game has names and copy in both languages', () => {
  assert.ok(GAMES.length >= 1);
  for (const g of GAMES) {
    for (const lang of ['en', 'tr']) {
      assert.ok(g[lang] && g[lang].name, `${g.id} ${lang}.name`);
      assert.ok(g[lang].tagline, `${g.id} ${lang}.tagline`);
    }
  }
});

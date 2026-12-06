# byEllen Studio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Single-page bilingual (EN/TR) studio portfolio site for players, plus a privacy page.

**Architecture:** Static HTML/CSS + classic `<script>` files (no modules, so `index.html` also works when opened from disk). Game data and UI strings are plain JS objects; `main.js` renders the grid/dialog from them. Pure helpers export via `module.exports` when present so Node can test them.

**Tech Stack:** HTML, CSS, vanilla JS, `node --test` for helper tests (Node 24 is installed). No dependencies.

**Spec:** `docs/superpowers/specs/2026-12-06-studio-site-design.md`

## Global Constraints
- Colors: background `#050605`, neon accent `#39ff6a`; body text `#d8ffe0`.
- Font: Barlow Condensed (ExtraBold, SemiBold) bundled from `D:\duckcleaner\Assets\UI\Fonts`, with its OFL license file. No third-party network requests.
- Languages: `en`, `tr`. Default = stored choice, else `tr` if the browser's first language starts with `tr`, else `en`. Choice persisted in `localStorage` key `lang`.
- Store buttons render only when their link is non-empty.
- Respect `prefers-reduced-motion` (no glow pulse, no hover scale).
- Grid: 3 columns ≥ 900px, 2 ≥ 600px, 1 below.

## Review Focus
- Dialog opened by keyboard: Esc closes, focus returns to the card → use native `<dialog>`; checked in Task 3 browser verification.
- Unknown/garbage `localStorage.lang` (e.g. `"de"`) → falls back to browser rule → test in Task 2.
- Game with empty store links (current state) → no dead buttons → test in Task 2.
- Missing translation key → shows the English string, never `undefined` → test in Task 2.
- Phone width 375px → no horizontal scroll → Task 4 browser check.

---

### Task 1: Repo, assets

**Files:**
- Create: `.gitignore`, `assets/fonts/BarlowCondensed-ExtraBold.ttf`, `assets/fonts/BarlowCondensed-SemiBold.ttf`, `assets/fonts/OFL.txt`, `assets/img/duck-wash/shot-1.jpg … shot-5.jpg`, `assets/img/duck-wash/icon.png`

- [ ] `git init`; copy fonts + OFL; copy `Assets/UI/Icons/duck.png` as `icon.png`.
- [ ] Convert screenshots to JPEG (quality 85, keep 440×782) in this order: `004833`→shot-1 (cover), `004215`→2, `004155`→3, `004402`→4, `004143`→5. Use PowerShell `System.Drawing`.
- [ ] Verify each jpg < 120 KB. Commit.

### Task 2: Data, i18n helpers, tests

**Files:**
- Create: `js/i18n.js`, `js/games.js`, `tests/site.test.js`

**Interfaces — Produces:**
- `STRINGS: { en: {key: string}, tr: {key: string} }` (in `i18n.js`)
- `pickLang(stored: string|null, browserLangs: string[]) -> 'en'|'tr'`
- `t(lang, key) -> string` (falls back to `STRINGS.en[key]`, then `key`)
- `GAMES: Array<{ id, status: 'live'|'soon', cover, icon, shots: string[], links: { googlePlay: string, appStore: string }, en: {name, tagline, description, meta}, tr: {...} }>` (in `games.js`)
- `storeLinks(game) -> Array<{ store: 'googlePlay'|'appStore', url }>` (only non-empty)

- [ ] Write tests: `pickLang('tr', ['en-US'])==='tr'`; `pickLang(null, ['tr-TR'])==='tr'`; `pickLang(null, ['de-DE'])==='en'`; `pickLang('de', ['tr'])==='tr'`; `pickLang(null, [])==='en'`; `t('tr','missing_only_in_en')` returns the EN string; `storeLinks({links:{googlePlay:'',appStore:''}})` is `[]`; every `GAMES` entry has non-empty `en.name` and `tr.name`.
- [ ] Run `node --test tests/` → FAIL. Implement. Run → PASS. Commit.

### Task 3: Page, styles, rendering

**Files:**
- Create: `index.html`, `css/style.css`, `js/main.js`

- [ ] `index.html`: nav (wordmark, Games/Studio/Contact anchors, EN/TR button), hero, `#games` grid container, `#studio`, `#contact`, footer with link to `privacy.html`, one `<dialog id="game-dialog">`. All visible text via `data-i18n="key"`. Scripts: `i18n.js`, `games.js`, `main.js`.
- [ ] `main.js`: `applyLang(lang)` sets `<html lang>`, fills `[data-i18n]`, re-renders grid; `renderGames(lang)` builds cards from `GAMES` and pads with "Coming soon" cards to a multiple of 3; card click → fill + `showModal()` the dialog; dialog close button + backdrop click close it.
- [ ] `style.css`: per Global Constraints; `@font-face` for both weights; live card neon border + glow; dashed soon cards; dialog styled to match.
- [ ] Verify in the browser pane: renders, EN/TR toggles and persists after reload, dialog opens/closes via mouse and Esc, no console errors. Commit.

### Task 4: Privacy page + final check

**Files:**
- Create: `privacy.html`

- [ ] EN + TR sections (toggle reuses `i18n.js` `pickLang`), covering: who we are, data the game handles (ad SDK: Unity LevelPlay and its ad networks may collect device identifiers/advertising ID for ads; game progress saved locally on the device), children, contact email placeholder, last-updated date 2026-12-06. Banner noting it is a draft pending legal review — **remove before publishing**.
- [ ] Browser check at 375px and desktop for both pages; `node --test tests/` passes. Commit.

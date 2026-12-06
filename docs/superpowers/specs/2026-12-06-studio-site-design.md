# byEllen Studio — Website Design (short)

## Intent
A portfolio-style site for **byEllen Studio**, aimed at **players**. First game: Duck Wash 3D (duckcleaner). More games will be added over time, so adding a game must be easy.

## Goals
- Visitors immediately see the studio and its games, and can reach the store pages in one or two clicks.
- Adding a new game = one new entry in a data file plus its images. No layout changes.
- Bilingual: **English + Turkish**, with an EN/TR switch.
- Hosts the **privacy policy** the stores require for an ad-supported game.

## Non-goals
- No blog, news, accounts, newsletter or analytics for now.
- No logo yet (the studio name is set in type as the wordmark).
- No backend.

## Anti-goals
- Looks like a generic template, or is hard to read (neon on black must stay legible).
- Adding the second game means editing HTML in several places.

## Approaches considered
1. **Plain static site (HTML/CSS/JS), no build step** — **chosen.** Free hosting (GitHub Pages/Netlify), nothing to install, games kept in one data list.
2. Static site generator (Astro) — per-game pages and a blog are easy, but needs Node, a build step and upkeep. Too heavy for one game.
3. Site builder (Framer/Wix) — no code, but a monthly fee and template-bound design.

## Decided with the user
- Single page, layout **B: studio header + games grid** (chosen from the mockups).
- Colors: black background, dark neon green accent.
- Languages: EN + TR.

## Page structure
1. **Nav:** "byEllen" wordmark · Games · Studio · Contact · EN/TR switch. Links scroll within the page.
2. **Hero:** glowing "byEllen Studio" + one-line tagline + "See our games ↓".
3. **Games grid:** one card per game (image, name, one-liner). Duck Wash 3D card is highlighted. Fill the row with dashed "Coming soon" cards.
4. **Game detail:** clicking a card opens a dialog with a large image, screenshot strip, description, platform/price line and Google Play / App Store buttons.
5. **Studio:** 2–3 sentences about the studio.
6. **Contact:** email + social buttons.
7. **Footer:** © byEllen Studio · Privacy Policy link.
- **Separate page:** `privacy.html`, simple text page in the same style, EN + TR.

## Calls made by Claude (correct any)
- **Language:** default follows the browser language (Turkish → TR, otherwise EN); the choice is remembered. All text lives in one place per language.
- **Game data:** `games.js` holds a list of games with fields for both languages (name, tagline, description, images, store links, status). The grid and dialog are generated from it.
- **Screenshots:** taken from `D:\duckcleaner\Assets\Screenshots` and optimized for the web.
- **Font:** a free font bundled with the site (no calls to Google's servers), so the page loads with no third-party requests.
- **Accessibility:** keyboard-usable dialog, alt text on images, sufficient contrast, respects reduced-motion settings for the glow and hover effects.
- **Responsive:** grid goes from 3 columns to 2 to 1 on phones, since most visitors will be on mobile.
- **Placeholders** until the user supplies them: store links (buttons hidden if a link is empty), contact email, social links, studio text. Privacy policy is a draft based on what the game actually uses (LevelPlay ads, local saves); **the user must have it legally checked.**
- **Location:** its own folder, `D:\byellen-studio-site`, separate from the Unity project, as its own git repo.

## Left to the builder
Exact spacing, glow intensity, hover animations, image sizes, and copy wording within the above.

## Out of scope for now
Publishing/hosting setup (GitHub Pages or Netlify) — a separate, quick step once the site is ready.

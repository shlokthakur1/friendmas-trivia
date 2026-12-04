# Friendsmas 2026 — Trivia & Mini-Games Web App

Interactive, TV-castable and phone-friendly React + Vite + Tailwind CSS party hub built for a 9-person Friendsmas game night (3 teams of 3).

## Features

- **Persistent Live Team Scoreboard (`src/components/Scoreboard.jsx`)**:
  - Editable team names (default: **Team Santa**, **Team Grinch**, **Team Elves**).
  - Quick `+1`, `+2`, `+5`, `+0.5`, and `-1` controls, automatic 1st-place crown indicator, collapsible mobile/TV drawer, and `localStorage` persistence.
- **Host Controls & TV Spotlight Mode**:
  - Default **TV Safe Mode** keeps every answer and landmark `alt` text hidden until its card's **Reveal** button is clicked.
  - Global **Host Mode** toggle reveals all answers at once (handy on the host's phone while casting TV Safe Mode to the living room TV).
  - Any trivia card, group poll, flag, or European photo can expand into a distraction-free **TV Fullscreen Spotlight** modal.
- **5 Game Tabs (`src/data/gameData.js`)**:
  1. **Round 1: 2026 Wrapped** — 8 flashcard questions across Sports, Music, Movies, Space, Aussie, Bollywood, Design, and Global (1 pt each).
  2. **Round 2: Name That Tune** — 8 tracks with Vibe badges, one-click **Open in Spotify** links, and click-to-reveal Title & Artist (2 pts each).
  3. **Round 3: Group Poll ("Who in the Room?")** — Interactive chips for all 9 players (`Havish, Kan, Aanshi, Vedha, Vihaan, Shlok, Prachi, Arnav, Adhithi`) + 8 majority-rules superlatives with persistent winner tagging (2 pts each).
  4. **Round 4: Visual Finale** — Part A Emoji Movie Decoder, Part B The Flag Game (`flagcdn.com`), and Part C Where in Europe Is This Photo? (2 pts each).
  5. **Mini-Games & Finale** — Built-in precision arena timer (`src/components/TimerWidget.jsx`) with presets for `90s Candy Cane Relay`, `10.00s Blind Count` (with Blind TV Screen mask & stand-up timestamp markers), `20m Gingerbread Showdown`, and `30s Melbourne Auction Pitch`, plus structured rule & rubric cards.

## Customizing Content

All questions, answers, Spotify search links, player names, image paths, and mini-game rules live in a single file:

- `src/data/gameData.js`

## Local Development

```bash
npm install
npm run dev
```

## Production Build & GitHub Pages Deployment

```bash
npm run build
```

Configured with `base: './'` in `vite.config.js` and `.github/workflows/deploy.yml` to automatically build and publish `./dist` to the `gh-pages` branch on every push to `main`.
To finish enabling GitHub Pages once `gh-pages` is created, ensure **Settings → Pages → Build and deployment → Source** is set to **Deploy from a branch** (`gh-pages` / `/ (root)`).

# Friendsmas 2026 — 2026 Friends Wrapped & Mini-Games

Interactive, TV-castable React + Vite + Tailwind CSS party hub built for our 9-person Friendsmas night (`Havish, Kan, Aanshi, Vedha, Vihaan, Shlok, Prachi, Arnav, Adhithi`).

## 2 Main Tabs

1. **2026 Friends Wrapped (`src/components/WrappedExperience.jsx`, `src/data/wrappedData.js`)**:
   - Spotify Wrapped–style **12-Slide Interactive TV Story Deck** with segmented progress bars, keyboard arrow navigation, auto-play, optional WebAudio synth cues, and **TV Cinema Fullscreen Mode**.
   - Powered by real Messenger analytics from **`fascists and liberals`** (`1,576` messages, `9,323` words, `779` reactions, `176` photos/videos) plus `9` splinter friend-group threads (`3,924` multiverse messages).
   - Individual **2026 Superlative & Persona Spotlight Cards** for all 9 friends, interactive **“Who Typed This?”** TV reveal game, activity charts, and a filterable Quote Vault.
2. **Mini-Games & Finale (`src/components/Scoreboard.jsx`, `src/components/TimerWidget.jsx`, `src/data/gameData.js`)**:
   - Persistent **Live Team Scoreboard** (editable team names, `+1`, `+2`, `+5`, `+0.5`, `-1`, `localStorage` persistence).
   - Built-in **Arena Countdown & Precision 10.00s Blind Stopwatch** with Blind TV Screen mask & stand-up timestamp markers.
   - All 4 physical showdowns culminating in **Prachi’s Gingerbread House Showdown** & 30-second Melbourne Real Estate Auction Pitch.

## Local Development & Build

```bash
npm install
npm run dev
npm run lint
npm run build
```

Automatically deployed to GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`.

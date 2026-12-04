// ============================================================================
// Friendsmas 2026 — Party Metadata, Navigation Tabs & Mini-Games Data
// ============================================================================

export const PARTY_META = {
  title: 'Friendsmas 2026',
  subtitle: '2026 Friends Wrapped & Mini-Games Night',
  formatNote: '9 Friends · 3 Teams of 3',
};

export const DEFAULT_TEAMS = [
  { id: 'team-santa', name: 'Team Santa', score: 0 },
  { id: 'team-grinch', name: 'Team Grinch', score: 0 },
  { id: 'team-elves', name: 'Team Elves', score: 0 },
];

export const NAV_TABS = [
  { id: 'wrapped', label: '2026 Friends Wrapped', shortLabel: '2026 Friends Wrapped' },
  { id: 'mini-games', label: 'Mini-Games & Finale', shortLabel: 'Mini-Games & Finale' },
];

export const PLAYERS = [
  'Havish',
  'Kan',
  'Aanshi',
  'Vedha',
  'Vihaan',
  'Shlok',
  'Prachi',
  'Arnav',
  'Adhithi',
];

// ----------------------------------------------------------------------------
// Tab 2: Mini-Games & Grand Finale + Built-In Timer Presets
// ----------------------------------------------------------------------------
export const TIMER_PRESETS = [
  {
    id: 'candy-cane-90s',
    label: '90s Candy Cane Relay',
    shortLabel: '90s Relay',
    mode: 'countdown',
    durationMs: 90 * 1000,
    description: '90-second countdown for Mini-Game 1 mouth-hook candy cane relay.',
  },
  {
    id: 'blind-count-10s',
    label: '10.00s Blind Count',
    shortLabel: '10.00s Blind Count',
    mode: 'blind-count',
    targetMs: 10 * 1000,
    description:
      'High-precision 0.00s stopwatch with optional Blind TV Mode & Stand-Up timestamp markers.',
  },
  {
    id: 'gingerbread-20m',
    label: '20m Gingerbread Showdown',
    shortLabel: '20m Gingerbread',
    mode: 'countdown',
    durationMs: 20 * 60 * 1000,
    description: '20-minute build timer for Prachi’s Gingerbread House Grand Finale.',
  },
  {
    id: 'auction-pitch-30s',
    label: '30s Melbourne Auction Pitch',
    shortLabel: '30s Auction Pitch',
    mode: 'countdown',
    durationMs: 30 * 1000,
    description: '30-second countdown per team for the Melbourne Real Estate Auction Pitch.',
  },
];

export const MINI_GAMES_DATA = {
  title: 'Mini-Games & Grand Finale',
  subtitle: 'Physical living-room showdowns + Prachi’s Gingerbread House Grand Finale',
  games: [
    {
      id: 'mg-1',
      number: 1,
      title: 'Mini-Game 1: Candy Cane Pickup',
      whenBadge: 'Showdown 1 · 90s Relay',
      timerPresetId: 'candy-cane-90s',
      isFinale: false,
      setup: '2 bowls per team placed side-by-side (or relay distance apart) and 15 candy canes.',
      howToPlay:
        'Each player holds one candy cane in their mouth as a hook to transfer candy canes from Bowl A to Bowl B in a 90-second team relay. Strictly zero hands allowed—if a candy cane drops on the table, hook it back up or tag the next teammate!',
      scoring: '1st Place = 5 pts · 2nd Place = 3 pts · 3rd Place = 1 pt',
    },
    {
      id: 'mg-2',
      number: 2,
      title: 'Mini-Game 2: The 10-Second Count',
      whenBadge: 'Showdown 2 · Blind Stopwatch',
      timerPresetId: 'blind-count-10s',
      isFinale: false,
      setup:
        'Zero props needed! All 9 players sit down with their eyes closed (turn on Blind Screen on the timer above so nobody peeks).',
      howToPlay:
        'On the host’s "GO!", everyone counts silently in their head and stands up at what they believe is the exact 10.00-second mark. Host taps "Mark Stand-Up" as players rise to capture exact hundredths of a second!',
      scoring:
        'Closest individual earns 5 pts for their team · 2nd Closest = 3 pts · 3rd Closest = 1 pt',
    },
    {
      id: 'mg-3',
      number: 3,
      title: 'Mini-Game 3: Silent Line-Up',
      whenBadge: 'Showdown 3 · Zero-Words Challenge',
      timerPresetId: null,
      isFinale: false,
      setup:
        'Clear an open strip of living room floor. Zero talking, zero mouthing words, and zero holding up fingers to show numbers!',
      howToPlay:
        'All 9 players must silently arrange themselves into a single ordered line across two quick sub-rounds:\n• Sub-round A: Line up in chronological order by Birthday (Jan 1 → Dec 31).\n• Sub-round B: Line up from smallest to largest Shoe Size.',
      scoring: '2.5 pts per successful sub-round (awarded to flawless teams / group bonus)',
    },
    {
      id: 'mg-4',
      number: 4,
      title: 'Mini-Game 4 (Grand Finale): Prachi’s Gingerbread House Showdown',
      whenBadge: 'Showdown 4 · Grand Finale',
      timerPresetId: 'gingerbread-20m',
      isFinale: true,
      setup:
        '1 Gingerbread House kit, royal icing mortar, and festive lollies/decorations per team of 3.',
      howToPlay:
        'Teams have 15–20 minutes on the clock to engineer, assemble, and decorate their dream festive property. Immediately after tools-down, each team delivers a high-energy 30-second Melbourne Real Estate Auction Pitch ("On the market, booming inner-north charm, indoor-outdoor flow!") to convince the judges.',
      scoring: 'Up to 10 pts max per team across 4 judging categories:',
      rubric: [
        {
          label: 'Structural Integrity',
          points: '3 pts',
          detail: 'Roof stays standing, walls load-bearing, survives gentle table tap.',
        },
        {
          label: 'Festive Aesthetics',
          points: '3 pts',
          detail: 'Icing craftsmanship, landscaping, curb appeal, and creative flair.',
        },
        {
          label: '30-sec Melbourne Real Estate Auction Pitch',
          points: '3 pts',
          detail: 'Auctioneer cadence, property buzzwords, and crowd hype.',
        },
        {
          label: 'Prachi’s Executive Bonus',
          points: '1 pt',
          detail: 'Sole executive discretion for standout X-factor.',
        },
      ],
    },
  ],
};

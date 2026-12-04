// ============================================================================
// Friendsmas 2026 — Single Source of Truth Game Data
// Edit questions, tracks, players, photos, or mini-game rules directly below.
// ============================================================================

export const PARTY_META = {
  title: 'Friendsmas 2026',
  subtitle: 'Trivia & Mini-Games Night',
  formatNote: '9 Players · 3 Teams of 3',
};

export const DEFAULT_TEAMS = [
  { id: 'team-santa', name: 'Team Santa', score: 0 },
  { id: 'team-grinch', name: 'Team Grinch', score: 0 },
  { id: 'team-elves', name: 'Team Elves', score: 0 },
];

export const NAV_TABS = [
  { id: 'round-1', label: 'Round 1: 2026 Wrapped', shortLabel: 'R1: Wrapped' },
  { id: 'round-2', label: 'Round 2: Name That Tune', shortLabel: 'R2: Tune' },
  { id: 'round-3', label: 'Round 3: Group Poll', shortLabel: 'R3: Poll' },
  { id: 'round-4', label: 'Round 4: Visual Finale', shortLabel: 'R4: Visuals' },
  { id: 'mini-games', label: 'Mini-Games & Finale', shortLabel: 'Mini-Games' },
];

// ----------------------------------------------------------------------------
// Tab 1: Round 1 — 2026 Wrapped (8 Questions, 1 pt each)
// ----------------------------------------------------------------------------
export const ROUND_1_DATA = {
  title: 'Round 1 — 2026 Wrapped',
  pointsLabel: '1 pt per correct answer · 8 pts max',
  description:
    'Flashback through the biggest moments in sports, cinema, music, space, and culture from 2026.',
  nextMiniGameHint: 'Up Next After Round 1: Mini-Game 1 — Candy Cane Pickup (90s Relay)',
  questions: [
    {
      id: 'r1-q1',
      number: 1,
      category: 'Sports',
      prompt: 'Which country hosted the 2026 FIFA World Cup alongside the USA and Mexico?',
      answer: 'Canada',
    },
    {
      id: 'r1-q2',
      number: 2,
      category: 'Music',
      prompt: 'Which artist headlined the 2026 Super Bowl Halftime Show in Santa Clara, California?',
      answer: 'Bad Bunny',
    },
    {
      id: 'r1-q3',
      number: 3,
      category: 'Movies',
      prompt:
        'Which long-awaited sequel starring Anne Hathaway and Meryl Streep hit cinemas in May 2026?',
      answer: 'The Devil Wears Prada 2',
    },
    {
      id: 'r1-q4',
      number: 4,
      category: 'Space',
      prompt:
        'NASA’s Artemis II mission made headlines in 2026 for sending astronauts around which celestial body for the first time since 1972?',
      answer: 'The Moon',
    },
    {
      id: 'r1-q5',
      number: 5,
      category: 'Aussie',
      prompt:
        'Which iconic Australian chocolate biscuit comes in Double Coat, Mint Slice, and Chewy Caramel?',
      answer: 'Tim Tam',
    },
    {
      id: 'r1-q6',
      number: 6,
      category: 'Bollywood',
      prompt:
        'Which Shah Rukh Khan action thriller co-starring Suhana Khan was one of the most anticipated Bollywood releases of 2026?',
      answer: 'King',
    },
    {
      id: 'r1-q7',
      number: 7,
      category: 'Design',
      prompt: 'What soft, airy off-white shade did Pantone name as the 2026 Color of the Year?',
      answer: 'Cloud Dancer (PANTONE 11-4201)',
    },
    {
      id: 'r1-q8',
      number: 8,
      category: 'Global',
      prompt:
        "Which major European city hosted the 2026 Winter Olympics alongside Cortina d'Ampezzo?",
      answer: 'Milan (Milano Cortina 2026)',
    },
  ],
};

// ----------------------------------------------------------------------------
// Tab 2: Round 2 — Name That Tune (8 Tracks, 1 pt Title + 1 pt Artist)
// ----------------------------------------------------------------------------
export const ROUND_2_DATA = {
  title: 'Round 2 — Name That Tune',
  pointsLabel: '1 pt Song Title + 1 pt Artist · 16 pts max',
  description:
    'Play the intro snippet before hitting reveal! Teams write down both the exact track title and the artist.',
  nextMiniGameHint: 'Up Next After Round 2: Mini-Game 2 — The 10-Second Blind Count',
  tracks: [
    {
      id: 'r2-t1',
      number: 1,
      vibe: 'Bollywood Hype',
      title: 'Badtameez Dil',
      artist: 'Benny Dayal',
      note: 'Yeh Jawaani Hai Deewani',
      spotifyUrl: 'https://open.spotify.com/search/Badtameez%20Dil%20Benny%20Dayal',
    },
    {
      id: 'r2-t2',
      number: 2,
      vibe: 'Bollywood Throwback',
      title: 'Ek Pal Ka Jeena',
      artist: 'Lucky Ali',
      note: 'Kaho Naa... Pyaar Hai',
      spotifyUrl: 'https://open.spotify.com/search/Ek%20Pal%20Ka%20Jeena%20Lucky%20Ali',
    },
    {
      id: 'r2-t3',
      number: 3,
      vibe: 'Bollywood Party',
      title: 'Kala Chashma',
      artist: 'Amar Arshi, Badshah, Neha Kakkar',
      note: null,
      spotifyUrl: 'https://open.spotify.com/search/Kala%20Chashma%20Amar%20Arshi%20Badshah',
    },
    {
      id: 'r2-t4',
      number: 4,
      vibe: '2000s Throwback',
      title: 'Yeah!',
      artist: 'Usher ft. Lil Jon & Ludacris',
      note: null,
      spotifyUrl: 'https://open.spotify.com/search/Yeah!%20Usher%20Lil%20Jon%20Ludacris',
    },
    {
      id: 'r2-t5',
      number: 5,
      vibe: '2010s Pop',
      title: 'Levitating',
      artist: 'Dua Lipa',
      note: null,
      spotifyUrl: 'https://open.spotify.com/search/Levitating%20Dua%20Lipa',
    },
    {
      id: 'r2-t6',
      number: 6,
      vibe: 'Aussie Anthem',
      title: 'Mr. Brightside',
      artist: 'The Killers',
      note: null,
      spotifyUrl: 'https://open.spotify.com/search/Mr.%20Brightside%20The%20Killers',
    },
    {
      id: 'r2-t7',
      number: 7,
      vibe: 'Holiday Classic',
      title: 'All I Want for Christmas Is You',
      artist: 'Mariah Carey',
      note: null,
      spotifyUrl:
        'https://open.spotify.com/search/All%20I%20Want%20for%20Christmas%20Is%20You%20Mariah%20Carey',
    },
    {
      id: 'r2-t8',
      number: 8,
      vibe: 'Holiday Banger',
      title: 'Last Christmas',
      artist: 'Wham!',
      note: null,
      spotifyUrl: 'https://open.spotify.com/search/Last%20Christmas%20Wham!',
    },
  ],
};

// ----------------------------------------------------------------------------
// Tab 3: Round 3 — Group Poll ("Who in the Room?")
// ----------------------------------------------------------------------------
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

export const ROUND_3_DATA = {
  title: 'Round 3 — Group Poll ("Who in the Room?")',
  pointsLabel: "2 pts if your team matches the room's majority vote · 16 pts max",
  description:
    'Everyone votes on 3-2-1! Teams lock in who they think the room will crown as the majority pick, then tag the winner on each card.',
  nextMiniGameHint: 'Up Next After Round 3: Mini-Game 3 — Silent Line-Up (Birthday & Shoe Size)',
  prompts: [
    {
      id: 'r3-p1',
      number: 1,
      prompt:
        'Who is most likely to survive a zombie apocalypse (and who is dying in the first 5 minutes)?',
    },
    {
      id: 'r3-p2',
      number: 2,
      prompt: 'Who takes the longest to reply to a group chat message?',
    },
    {
      id: 'r3-p3',
      number: 3,
      prompt:
        'Who is most likely to accidentally book flights for the wrong date or wrong airport?',
    },
    {
      id: 'r3-p4',
      number: 4,
      prompt: 'Who is most likely to start an unnecessary debate at 1:00 AM?',
    },
    {
      id: 'r3-p5',
      number: 5,
      prompt: 'Who will be the first person to visit Shlok & Prachi in Dubai?',
    },
    {
      id: 'r3-p6',
      number: 6,
      prompt: 'Who is most likely to cry during a Pixar movie?',
    },
    {
      id: 'r3-p7',
      number: 7,
      prompt: 'Who would win in a MasterChef mystery-box cook-off?',
    },
    {
      id: 'r3-p8',
      number: 8,
      prompt:
        'Who is most likely to get kicked out of an Uber or a club for something completely innocent?',
    },
  ],
};

// ----------------------------------------------------------------------------
// Tab 4: Round 4 — Visual & Puzzle Finale (2 pts each)
// ----------------------------------------------------------------------------
export const ROUND_4_DATA = {
  title: 'Round 4 — Visual & Puzzle Finale',
  pointsLabel: '2 pts per correct puzzle · 24 pts max',
  description:
    'Three visual lightning stages on the big screen: decode the movie emojis, name the world flags, and pinpoint the European landmarks.',
  nextMiniGameHint:
    "Up Next After Round 4: Grand Finale — Prachi’s Gingerbread House Showdown (10 pts max)",
  emojiMovies: [
    {
      id: 'r4-e1',
      number: 1,
      emojis: '🚢 🧊 💔 🎶',
      answer: 'Titanic',
    },
    {
      id: 'r4-e2',
      number: 2,
      emojis: '👨‍🚀 🌽 🕳️ ⏰',
      answer: 'Interstellar',
    },
    {
      id: 'r4-e3',
      number: 3,
      emojis: '🚂 🇮🇳 💑 🏃‍♀️',
      answer: 'Dilwale Dulhania Le Jayenge (DDLJ)',
    },
    {
      id: 'r4-e4',
      number: 4,
      emojis: '🦁 👑 🌅 🐗',
      answer: 'The Lion King',
    },
  ],
  flags: [
    {
      id: 'r4-f1',
      number: 1,
      flagUrl: 'https://flagcdn.com/w320/bd.png',
      answer: 'Bangladesh',
    },
    {
      id: 'r4-f2',
      number: 2,
      flagUrl: 'https://flagcdn.com/w320/ch.png',
      answer: 'Switzerland',
    },
    {
      id: 'r4-f3',
      number: 3,
      flagUrl: 'https://flagcdn.com/w320/ro.png',
      answer: 'Romania (or Chad)',
    },
    {
      id: 'r4-f4',
      number: 4,
      flagUrl: 'https://flagcdn.com/w320/ae.png',
      answer: 'United Arab Emirates (UAE)',
    },
  ],
  landmarks: [
    {
      id: 'r4-l1',
      number: 1,
      imageUrl: './landmarks/europe-1.jpg',
      answer: 'Cinque Terre, Italy',
    },
    {
      id: 'r4-l2',
      number: 2,
      imageUrl: './landmarks/europe-2.jpg',
      answer: 'Neuschwanstein Castle, Germany',
    },
    {
      id: 'r4-l3',
      number: 3,
      imageUrl: './landmarks/europe-3.jpg',
      answer: 'Santorini, Greece',
    },
    {
      id: 'r4-l4',
      number: 4,
      imageUrl: './landmarks/europe-4.jpg',
      answer: 'Amsterdam Canals, Netherlands',
    },
  ],
};

// ----------------------------------------------------------------------------
// Tab 5: Mini-Games & Grand Finale + Built-In Timer Presets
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
  subtitle: 'Physical between-round showdowns + Prachi’s Gingerbread House Grand Finale',
  games: [
    {
      id: 'mg-1',
      number: 1,
      title: 'Mini-Game 1: Candy Cane Pickup',
      whenBadge: 'After Round 1',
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
      whenBadge: 'After Round 2',
      timerPresetId: 'blind-count-10s',
      isFinale: false,
      setup: 'Zero props needed! All 9 players sit down with their eyes closed (turn on Blind Screen on the timer above so nobody peeks).',
      howToPlay:
        'On the host’s "GO!", everyone counts silently in their head and stands up at what they believe is the exact 10.00-second mark. Host taps "Mark Stand-Up" as players rise to capture exact hundredths of a second!',
      scoring:
        'Closest individual earns 5 pts for their team · 2nd Closest = 3 pts · 3rd Closest = 1 pt',
    },
    {
      id: 'mg-3',
      number: 3,
      title: 'Mini-Game 3: Silent Line-Up',
      whenBadge: 'After Round 3',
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
      whenBadge: 'After Round 4 · Grand Finale',
      timerPresetId: 'gingerbread-20m',
      isFinale: true,
      setup:
        '1 Gingerbread House kit, royal icing mortar, and festive lollies/decorations per team of 3.',
      howToPlay:
        'Teams have 15–20 minutes on the clock to engineer, assemble, and decorate their dream festive property. Immediately after tools-down, each team delivers a high-energy 30-second Melbourne Real Estate Auction Pitch ("On the market, booming inner-north charm, indoor-outdoor flow!") to convince the judges.',
      scoring: 'Up to 10 pts max per team across 4 judging categories:',
      rubric: [
        { label: 'Structural Integrity', points: '3 pts', detail: 'Roof stays standing, walls load-bearing, survives gentle table tap.' },
        { label: 'Festive Aesthetics', points: '3 pts', detail: 'Icing craftsmanship, landscaping, curb appeal, and creative flair.' },
        { label: '30-sec Melbourne Real Estate Auction Pitch', points: '3 pts', detail: 'Auctioneer cadence, property buzzwords, and crowd hype.' },
        { label: 'Prachi’s Executive Bonus', points: '1 pt', detail: 'Sole executive discretion for standout X-factor.' },
      ],
    },
  ],
};

import { siteConfig } from "@/config/site";

/* -------------------------------------------------------------------------- */
/*  Catalog preview                                                           */
/* -------------------------------------------------------------------------- */

export type PosterTheme =
  | "neon-dhara"
  | "raag"
  | "orbit-9"
  | "kaal"
  | "monsoon"
  | "pale-blue"
  | "agni"
  | "silsila";

export const catalogFilters = [
  "All",
  "Action",
  "Drama",
  "Sci-Fi",
  "Thriller",
  "Romance",
] as const;

export type CatalogFilter = (typeof catalogFilters)[number];

export type CatalogTitle = {
  id: string;
  title: string;
  theme: PosterTheme;
  /** Primary genre used for the small label on cards. */
  genre: string;
  /** Every genre this title can be discovered under. */
  genres: string[];
  year: number;
  rating: string;
  duration: string;
  durationSeconds: number;
  maturity: string;
  quality: string;
  badge: string;
  creator: string;
  quote: string;
  tagline: string;
  synopsis: string;
  audio: string;
  accent: string;
  accent2: string;
};

/**
 * Sample catalog used for the interactive Veda interface preview.
 * These are original, fictional titles created for this website.
 */
export const catalogTitles: CatalogTitle[] = [
  {
    id: "neon-dhara",
    title: "Neon Dhara",
    theme: "neon-dhara",
    genre: "Sci-Fi",
    genres: ["Sci-Fi", "Thriller"],
    year: 2026,
    rating: "8.8",
    duration: "2h 08m",
    durationSeconds: 7680,
    maturity: "U/A 16+",
    quality: "4K HDR",
    badge: "Veda Original",
    creator: "Ira Sen",
    quote: "The city remembers everything.",
    tagline: "In a city that never sleeps, memories are the only currency left.",
    synopsis:
      "In 2071 Mumbai, a memory archivist discovers a stolen evening that should not exist — and that someone will erase a whole city to get it back. A neon-soaked chase through rain, holograms and half-remembered love.",
    audio: "English · 5.1",
    accent: "#ff8768",
    accent2: "#3cc7d8",
  },
  {
    id: "raag",
    title: "Raag",
    theme: "raag",
    genre: "Drama",
    genres: ["Drama"],
    year: 2026,
    rating: "8.6",
    duration: "1h 54m",
    durationSeconds: 6840,
    maturity: "U/A 13+",
    quality: "4K HDR",
    badge: "Veda Original",
    creator: "Meera Joshi",
    quote: "Some notes never fade.",
    tagline: "A voice lost to the city. A raag that brings it home.",
    synopsis:
      "A rising playback singer returns to her guru's crumbling haveli in Varanasi for one last concert. Between monsoon leaks and old rivalries, she finds the melody she spent a lifetime chasing — and the courage to sing it plainly.",
    audio: "Hindi · 5.1",
    accent: "#ffc46b",
    accent2: "#d6513f",
  },
  {
    id: "orbit-9",
    title: "Orbit 9",
    theme: "orbit-9",
    genre: "Sci-Fi",
    genres: ["Sci-Fi"],
    year: 2026,
    rating: "8.4",
    duration: "2h 02m",
    durationSeconds: 7320,
    maturity: "U/A 13+",
    quality: "4K HDR",
    badge: "New release",
    creator: "Kabir Rao",
    quote: "Home is a signal away.",
    tagline: "Ninety million miles from Earth, something finally answers.",
    synopsis:
      "When the ninth relay station wakes after twenty years of silence, a stranded engineer has seventy-two hours to decide whether the voice on the other end is rescue — or the most patient warning humanity has ever received.",
    audio: "English · 5.1",
    accent: "#ff9b70",
    accent2: "#7b84ff",
  },
  {
    id: "kaal",
    title: "Kaal",
    theme: "kaal",
    genre: "Action",
    genres: ["Action", "Thriller"],
    year: 2026,
    rating: "8.2",
    duration: "2h 16m",
    durationSeconds: 8160,
    maturity: "A",
    quality: "4K HDR",
    badge: "Blockbuster",
    creator: "Arjun Malhotra",
    quote: "Time always collects.",
    tagline: "One night. One countdown. No way back.",
    synopsis:
      "A disgraced commando has until sunrise to stop a countdown that is not aimed at a building — it is aimed at the people he swore to forget. Shot across a single rain-drenched night in Old Delhi.",
    audio: "Hindi · 5.1",
    accent: "#ff5e4d",
    accent2: "#ffb24c",
  },
  {
    id: "agni",
    title: "Agni",
    theme: "agni",
    genre: "Action",
    genres: ["Action", "Drama"],
    year: 2025,
    rating: "8.0",
    duration: "2h 11m",
    durationSeconds: 7860,
    maturity: "U/A 16+",
    quality: "4K HDR",
    badge: "Fan favourite",
    creator: "Rhea Kapoor",
    quote: "Some fires build. Some destroy.",
    tagline: "She ran toward the flames. Now the past is catching up.",
    synopsis:
      "After a wildfire captain saves a village no one else would enter, a season of buried secrets threatens to burn down the quiet life she rebuilt — unless she confronts the night that made her.",
    audio: "Hindi · 5.1",
    accent: "#ff6c3c",
    accent2: "#ffd166",
  },
  {
    id: "the-last-monsoon",
    title: "The Last Monsoon",
    theme: "monsoon",
    genre: "Romance",
    genres: ["Romance", "Drama"],
    year: 2026,
    rating: "8.5",
    duration: "1h 48m",
    durationSeconds: 6480,
    maturity: "U/A 13+",
    quality: "4K HDR",
    badge: "Veda Original",
    creator: "Nila Banerjee",
    quote: "We'll always have the rain.",
    tagline: "One missed train. One borrowed umbrella. One night that changes everything.",
    synopsis:
      "Two strangers miss the last train out of a rain-soaked hill town and share an umbrella, a cup of chai and a night of honest conversation. By morning, the roads are open — and neither wants to leave.",
    audio: "Hindi · 5.1",
    accent: "#72cbd9",
    accent2: "#ffb17b",
  },
  {
    id: "pale-blue-hours",
    title: "Pale Blue Hours",
    theme: "pale-blue",
    genre: "Thriller",
    genres: ["Thriller"],
    year: 2025,
    rating: "8.1",
    duration: "1h 57m",
    durationSeconds: 7020,
    maturity: "U/A 16+",
    quality: "4K HDR",
    badge: "Critics' pick",
    creator: "Dev Anand",
    quote: "Nothing stays hidden at dawn.",
    tagline: "Every morning at 4:47, the phone rings. Nobody is on the line.",
    synopsis:
      "A lighthouse keeper on a quiet island starts receiving a call each dawn from a house that has been empty for thirty years. By winter, he answers — and the island begins to remember what it buried.",
    audio: "English · 5.1",
    accent: "#a8b9ff",
    accent2: "#ffb79a",
  },
  {
    id: "silsila",
    title: "Silsila",
    theme: "silsila",
    genre: "Romance",
    genres: ["Romance", "Drama"],
    year: 2025,
    rating: "7.9",
    duration: "1h 56m",
    durationSeconds: 6960,
    maturity: "U/A 13+",
    quality: "4K HDR",
    badge: "Feel-good",
    creator: "Tara Sethi",
    quote: "Some stories begin twice.",
    tagline: "The wedding of the year. Two people who cannot stand each other.",
    synopsis:
      "A hopeless romantic wedding planner and a stubborn florist are forced to work together on the season's biggest shaadi — only to realise the love story they are arranging is not the bride's.",
    audio: "Hindi · 5.1",
    accent: "#ff96a8",
    accent2: "#ffc57c",
  },
];

/** Titles that play automatically in the hero cinema preview. */
export const heroPlaylistIds = [
  "neon-dhara",
  "orbit-9",
  "the-last-monsoon",
  "raag",
  "kaal",
  "agni",
  "pale-blue-hours",
  "silsila",
] as const;

/* -------------------------------------------------------------------------- */
/*  Features                                                                  */
/* -------------------------------------------------------------------------- */

export type FeatureId =
  | "streaming"
  | "privacy"
  | "cast"
  | "plugins"
  | "offline"
  | "community";

export type Feature = {
  id: FeatureId;
  title: string;
  description: string;
  size: "wide" | "narrow";
};

export const features: Feature[] = [
  {
    id: "streaming",
    title: "Free Streaming",
    description:
      "No subscriptions. No rentals. No asterisks. Veda turns everything you already own, subscribe to or are authorised to watch into one gorgeous, instant library.",
    size: "wide",
  },
  {
    id: "privacy",
    title: "Privacy Focused",
    description:
      "No trackers, no ad IDs, no watching the watcher. Veda is local-first and transparent by design — your viewing life stays yours.",
    size: "narrow",
  },
  {
    id: "cast",
    title: "Cast to Your TV",
    description:
      "Send any title to the big screen in a tap. Switch audio and subtitle tracks without ever reaching for the remote.",
    size: "narrow",
  },
  {
    id: "plugins",
    title: "Create Custom Plugins",
    description:
      "Bring your own sources, libraries and add-ons. If it belongs to you, Veda plays it beautifully — and lets you shape how.",
    size: "wide",
  },
  {
    id: "offline",
    title: "Offline Downloading",
    description:
      "Save movies and full seasons in the quality you want. Flights, commutes and dead zones stop being a problem.",
    size: "wide",
  },
  {
    id: "community",
    title: "Community",
    description:
      "Built with the people who watch with it. Share setups, swap recommendations, request features and shape what comes next.",
    size: "narrow",
  },
];

/* -------------------------------------------------------------------------- */
/*  Quick start + FAQ                                                         */
/* -------------------------------------------------------------------------- */

export const quickSteps = [
  {
    title: "Get Veda",
    description:
      "Pick your platform and install the app — or open it straight from your browser. No bloat, no forty-step setup.",
  },
  {
    title: "Make it yours",
    description:
      "Sign in or stay local. Choose your languages, then add your own sources, folders and plugins from one calm place.",
  },
  {
    title: "Press play",
    description:
      "Browse, cast, download and pick up exactly where you left off — on any screen you happen to be holding.",
  },
] as const;

export const quickFacts = [
  {
    value: "4K · HDR",
    label: "Cinema-grade picture",
    detail: "Rich detail, deep contrast and buttery motion on every supported screen.",
  },
  {
    value: "Multi-audio",
    label: "Speak your language",
    detail: "Switch audio tracks and subtitles mid-scene without missing a line.",
  },
  {
    value: "One tap",
    label: "Cast anywhere",
    detail: "From palm to living room in a heartbeat, with controls that stay in your hand.",
  },
  {
    value: "Zero",
    label: "Trackers. Truly.",
    detail: "Local-first by architecture. What you watch never becomes someone's product.",
  },
] as const;

export const faqs = [
  {
    question: "What exactly is Veda?",
    answer:
      "Veda is a streaming app that brings movies, series, live channels and your personal library together in one place. It is designed to feel instant, look cinematic and stay out of your way — on your phone, TV, browser and desktop.",
  },
  {
    question: "Is Veda free to use?",
    answer:
      "Yes. Veda is built around free streaming without subscription lock-ins. There are no ads baked into the experience and no premium paywall hiding the basics — just your media, beautifully organised.",
  },
  {
    question: "Which devices does Veda support?",
    answer:
      "Veda is made for Android phones and tablets, Android TV, Google TV and Fire TV, every modern web browser, plus Windows, macOS and Linux. Your library, watchlist and progress stay in sync across every screen.",
  },
  {
    question: "How do I cast to my TV?",
    answer:
      "Make sure your phone and TV are on the same Wi-Fi network, tap the Cast icon on any title or inside the player, and pick your screen. You can change audio and subtitle tracks while casting without touching the remote.",
  },
  {
    question: "Can I download titles for offline viewing?",
    answer:
      "Yes. Tap the download icon on a movie or episode and pick your quality. Downloads live inside your Veda library, ready for flights, commutes and patchy networks.",
  },
  {
    question: "Does Veda track what I watch?",
    answer:
      "No. Veda is local-first and privacy-focused by design: no trackers, no advertising IDs and no selling your viewing habits. Your history, watchlist and preferences belong to you.",
  },
  {
    question: "Can I bring my own sources and plugins?",
    answer:
      "Absolutely. Add your own folders, network drives and custom plugins from Settings → Sources. Veda only connects to sources you own or are authorised to use.",
  },
  {
    question: "How do updates work?",
    answer:
      "Every platform stays on the same stable release. When a new build is ready, it appears on the Download page and inside the app. Updates are small, signed and quick to install.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/*  Docs                                                                      */
/* -------------------------------------------------------------------------- */

export type DocChapter = {
  id: string;
  number: string;
  title: string;
  lead: string;
  steps?: { title: string; text: string }[];
  paragraphs?: string[];
  tips?: { label: string; text: string }[];
  options?: { title: string; meta: string; text: string }[];
};

export const docChapters: DocChapter[] = [
  {
    id: "quick-start",
    number: "01",
    title: "Quick start",
    lead: "From first launch to your first frame in under two minutes. Veda is designed to get out of the way, so there is no account maze and no twelve-screen onboarding.",
    steps: [
      {
        title: "Install or open Veda",
        text: "Download the app for Android, Android TV, Windows, macOS or Linux — or head to the web app in any modern browser.",
      },
      {
        title: "Let Veda find your library",
        text: "Point Veda at the folders, drives or sources you want to watch. You can add more at any time from Settings → Sources.",
      },
      {
        title: "Start watching",
        text: "Pick anything from the home rails and press play. Veda remembers your position, audio track and subtitle choice automatically.",
      },
    ],
    tips: [
      {
        label: "Tip",
        text: "Your watchlist, progress and preferences sync across your devices. Start a film on your phone and finish it on the TV.",
      },
    ],
  },
  {
    id: "install",
    number: "02",
    title: "Install on every screen",
    lead: "Veda ships as one coherent app for every major platform, with the same interface, the same library and the same shortcuts.",
    options: [
      {
        title: "Android & Android TV",
        meta: `Stable build · v${siteConfig.release.version}`,
        text: "Install the universal APK on Android 8.0+ phones and tablets, or use the TV-optimised layout on Android TV, Google TV and Fire TV. Remote navigation is fully supported.",
      },
      {
        title: "Web app",
        meta: "Any modern browser",
        text: "Open Veda in Chrome, Edge, Safari or Firefox — no install needed. The web app works beautifully with mouse, keyboard, touch and cast.",
      },
      {
        title: "Windows, macOS & Linux",
        meta: `Stable build · v${siteConfig.release.version}`,
        text: "Pick the build that matches your chip and operating system. Desktop builds add keyboard shortcuts, picture-in-picture and background downloads.",
      },
    ],
    tips: [
      {
        label: "Note",
        text: "Download links always live on the Download page of this site. Keep Veda updated to receive playback fixes and new features first.",
      },
    ],
  },
  {
    id: "sources",
    number: "03",
    title: "Add your sources",
    lead: "Veda is a player at heart. It only connects to sources you own, subscribe to or are otherwise authorised to access — and it never bundles content of its own.",
    steps: [
      {
        title: "Open Settings → Sources",
        text: "You will see three calm sections: Local folders, Network drives and Plugins.",
      },
      {
        title: "Add a folder or drive",
        text: "Choose a folder on your device or point Veda to an SMB, WebDAV or DLNA location on your home network.",
      },
      {
        title: "Add a plugin (optional)",
        text: "Paste a plugin source URL or install a plugin file from someone you trust, then enable it with the toggle beside its name.",
      },
      {
        title: "Refresh your library",
        text: "Veda scans in the background and matches artwork, metadata and subtitles automatically. You can re-scan at any time.",
      },
    ],
    tips: [
      {
        label: "Respect creators",
        text: "Only add sources you own or are allowed to use. Veda does not host, supply or endorse any third-party content.",
      },
    ],
  },
  {
    id: "cast",
    number: "04",
    title: "Cast to your TV",
    lead: "Your phone becomes the remoteless remote. Casting works with Google Cast and DLNA devices on the same Wi-Fi network.",
    steps: [
      {
        title: "Connect to the same network",
        text: "Your phone and your TV or casting device need to be on the same Wi-Fi network.",
      },
      {
        title: "Tap the Cast icon",
        text: "Look for the Cast icon at the top of any title page or inside the player, then pick your screen from the list.",
      },
      {
        title: "Adjust tracks in your hand",
        text: "Audio, subtitles and episode controls stay on your phone while the picture plays on the big screen. Lock your phone and playback keeps going.",
      },
    ],
    tips: [
      {
        label: "Troubleshooting",
        text: "If your TV does not appear, make sure client isolation is off on your router and that both devices are on the 5 GHz band when possible. A quick toggle of Wi-Fi usually refreshes discovery.",
      },
    ],
  },
  {
    id: "downloads",
    number: "05",
    title: "Downloads & offline viewing",
    lead: "Save anything for later — perfect for flights, trains and places where the signal gives up before you do.",
    steps: [
      {
        title: "Tap the download icon",
        text: "You will find it on every movie and episode, or choose Download season from the series page.",
      },
      {
        title: "Pick your quality",
        text: "Choose from Original, High or Saver. Veda shows the estimated size before anything starts.",
      },
      {
        title: "Manage from Library → Downloads",
        text: "Pause, resume or remove downloads any time. Playback works completely offline, including subtitles and multiple audio tracks.",
      },
    ],
    tips: [
      {
        label: "Storage tip",
        text: "Downloads expire only if a source sets a licence window. Veda tells you before saving and keeps an eye on free space for you.",
      },
    ],
  },
  {
    id: "subtitles",
    number: "06",
    title: "Audio & subtitles",
    lead: "Watch the way you hear it best. Veda supports embedded tracks, external subtitle files and per-title preferences.",
    steps: [
      {
        title: "Choose inside the player",
        text: "Tap the Captions or Audio buttons while watching to see every track available for the title.",
      },
      {
        title: "Load an external subtitle",
        text: "From Settings → Playback → Subtitles, choose a local .srt or .vtt file. Veda can also search open subtitle folders you add.",
      },
      {
        title: "Fine-tune the picture",
        text: "Adjust subtitle size, colour, background and delay. Veda remembers your choice for the next title.",
      },
    ],
    tips: [
      {
        label: "Quality note",
        text: "Original quality is used whenever your device and connection support it. On slower networks Veda drops resolution smoothly before it drops playback.",
      },
    ],
  },
  {
    id: "privacy",
    number: "07",
    title: "Privacy & permissions",
    lead: "Veda does not need to know who you are to play your media. There are no ad trackers, no analytics SDKs and no shadow profiles.",
    paragraphs: [
      "Your library, watch history, downloads and preferences are stored locally on your device. If you enable sync across devices, only the minimum data needed to resume playback is encrypted and synced.",
      "Veda asks for storage access only to read the folders you choose and save downloads. Network access is used to talk to your own sources, fetch artwork and check for updates. Notifications are optional and used only for download and release alerts.",
      "You can clear watch history, remove synced devices or delete your local profile at any time from Settings → Privacy. Uninstalling Veda removes local library data and preferences from that device.",
    ],
    tips: [
      {
        label: "Read more",
        text: "The full Privacy Policy for this website and the Veda app lives at /privacy.",
      },
    ],
  },
];

export const docsTroubleshooting = [
  {
    problem: "A title keeps buffering",
    solution:
      "Open Settings → Playback and switch preferred quality to Auto. If you are casting, move your phone closer to the router or switch both devices to the 5 GHz network. Local files play best from a wired or 5 GHz connection.",
  },
  {
    problem: "My TV is not showing in the Cast list",
    solution:
      "Confirm both devices are on the same Wi-Fi network, turn off AP isolation on your router if it is enabled, and relaunch Veda. On Android TV, make sure the built-in Chromecast or DLNA service is awake.",
  },
  {
    problem: "Subtitles are out of sync",
    solution:
      "While a title is playing, open Captions → Subtitle delay and nudge it forward or back by 0.5 seconds until the dialogue lines up. Veda remembers the offset for that title.",
  },
  {
    problem: "A download stopped halfway",
    solution:
      "Open Library → Downloads, tap the paused item and choose Resume. Downloads resume from where they stopped, so you never lose what has already been saved.",
  },
  {
    problem: "Metadata or artwork looks wrong",
    solution:
      "Long-press a title (or right-click on desktop) and choose Fix match. You can also refresh a single source from Settings → Sources — Veda will re-scan in the background.",
  },
  {
    problem: "The web app will not connect to my local library",
    solution:
      "Browsers can only reach local sources over HTTPS or localhost. Open Veda over a secure connection, or use the desktop app for direct local-folder access.",
  },
];

export const docsToc = [
  ...docChapters.map((chapter) => ({
    id: chapter.id,
    number: chapter.number,
    title: chapter.title,
  })),
  { id: "troubleshooting", number: "08", title: "Troubleshooting" },
];

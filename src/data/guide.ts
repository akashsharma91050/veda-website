import { siteConfig } from "@/config/site";

export const guideCategories = [
  {
    id: "start",
    label: "Start here",
    description: "Install Veda and press play in minutes.",
  },
  {
    id: "library",
    label: "Library & sources",
    description: "Folders, drives, plugins and local files.",
  },
  {
    id: "watching",
    label: "Watching",
    description: "Casting, downloads, subtitles and external players.",
  },
  {
    id: "network",
    label: "Network & sync",
    description: "Unblock stubborn providers and keep devices in step.",
  },
  {
    id: "privacy",
    label: "Privacy & updates",
    description: "Permissions, backups and update channels.",
  },
  {
    id: "fixes",
    label: "Fixes & feedback",
    description: "Troubleshooting and bug reports that get fixed fast.",
  },
] as const;

export type GuideCategoryId = (typeof guideCategories)[number]["id"];

export type GuideBlock =
  | {
      type: "paragraphs";
      title?: string;
      paragraphs: string[];
    }
  | {
      type: "steps";
      title?: string;
      items: { title: string; text: string }[];
    }
  | {
      type: "options";
      title?: string;
      items: { title: string; meta?: string; text: string }[];
    }
  | {
      type: "bullets";
      title?: string;
      items: string[];
    }
  | {
      type: "code";
      title?: string;
      language?: string;
      caption?: string;
      lines: string[];
    }
  | {
      type: "table";
      title?: string;
      columns: string[];
      rows: string[][];
    }
  | {
      type: "tip";
      label: string;
      text: string;
    };

export type GuideSection = {
  id: string;
  heading: string;
  blocks: GuideBlock[];
};

export type GuideChapter = {
  slug: string;
  number: string;
  category: GuideCategoryId;
  title: string;
  kicker: string;
  summary: string;
  intro: string[];
  readTime: string;
  updated: string;
  sections: GuideSection[];
  related: string[];
};

/**
 * The Veda Guide — every chapter is a real, dedicated page at /guide/[slug].
 * Written in plain language, with no assumptions about how technical you are.
 */
export const guideChapters: GuideChapter[] = [
  {
    slug: "getting-started",
    number: "01",
    category: "start",
    title: "Getting started",
    kicker: "From download to first frame",
    summary:
      "Install Veda on any screen, add where your media lives, and press play — all in about two minutes.",
    intro: [
      "Veda is designed to get out of the way. There is no account maze, no twelve-step onboarding and no paywall hiding the controls. Once it is installed, you point it at the folders, drives or sources you are allowed to watch, and it builds a beautiful library for you.",
      "This chapter is the short version. Each step links to a deeper guide if you want to customise things later.",
    ],
    readTime: "3 min read",
    updated: "December 2026",
    sections: [
      {
        id: "install",
        heading: "Install Veda on your screen",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "Android & Android TV",
                meta: "APK · Android 8.0+",
                text: "Download the universal APK from the Download page. The same build covers phones, tablets, Android TV, Google TV and Fire TV, with a remote-friendly TV layout built in.",
              },
              {
                title: "Web App",
                meta: "Any modern browser",
                text: "Nothing to install. Open the Veda Web App in Chrome, Edge, Safari or Firefox to browse, cast and start watching straight away.",
              },
              {
                title: "Windows, macOS & Linux",
                meta: "Desktop apps",
                text: "Pick the build that matches your operating system and chip. Desktop adds keyboard shortcuts, picture-in-picture, direct local-folder playback and background downloads.",
              },
            ],
          },
          {
            type: "tip",
            label: "One home for every build",
            text: "Every platform and architecture lives on the Download page — including ARM builds, Linux packages and TV builds.",
          },
        ],
      },
      {
        id: "first-launch",
        heading: "Your first launch",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Let Veda settle in",
                text: "Open the app. It starts locally and immediately — no sign-in required. Pick your language and preferred subtitle style when prompted.",
              },
              {
                title: "Add a source",
                text: "Go to Settings → Sources and add a local folder, network drive or trusted plugin source. Veda scans in the background and fetches artwork and metadata as it goes.",
              },
              {
                title: "Start watching",
                text: "Head to Home, pick anything and press play. Veda remembers your position, audio track and subtitle choice per title.",
              },
            ],
          },
        ],
      },
      {
        id: "make-it-yours",
        heading: "Three settings worth knowing",
        blocks: [
          {
            type: "bullets",
            items: [
              "Settings → Playback: set your preferred quality, default audio language and subtitle style.",
              "Settings → Updates: choose the Stable or Beta channel, and decide whether Veda checks on startup.",
              "Settings → Privacy: clear watch history, remove synced devices or reset your local profile at any time.",
            ],
          },
          {
            type: "tip",
            label: "Local-first by default",
            text: "Your library, watchlist and history stay on your device unless you turn on cross-device sync. Nothing is sold, shared or used for ads.",
          },
        ],
      },
    ],
    related: ["install-every-screen", "adding-sources", "subtitles-audio"],
  },
  {
    slug: "install-every-screen",
    number: "02",
    category: "start",
    title: "Install on every screen",
    kicker: "Android, TV, web, Windows, macOS & Linux",
    summary:
      "The build to pick for every platform, what you need, and how to install each one cleanly.",
    intro: [
      "Veda ships as one coherent app for every major platform — the same interface, the same library and the same release. Pick your screen below and follow the short install notes.",
    ],
    readTime: "4 min read",
    updated: "December 2026",
    sections: [
      {
        id: "android-tv",
        heading: "Android, Android TV & Fire TV",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Download the universal APK",
                text: "Grab it from the Download page. When Android asks, allow installs from your browser for this one file.",
              },
              {
                title: "Install and open",
                text: "Tap Download complete → Install. Play Protect may ask you to confirm because this build came from veda.stream rather than the Play Store.",
              },
              {
                title: "On a TV, find Veda in your apps row",
                text: "The TV layout adds a launcher banner automatically and supports full d-pad navigation. You can also use the dedicated Android TV build.",
              },
            ],
          },
          {
            type: "tip",
            label: "Updating",
            text: "New APKs install over the old one and keep your sources, My List and watch progress. Google Play builds update automatically.",
          },
        ],
      },
      {
        id: "desktop",
        heading: "Windows, macOS & Linux",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "Windows",
                meta: "x64 & ARM64",
                text: "Choose x64 for Intel or AMD PCs, and ARM64 for Snapdragon or Copilot+ devices. If SmartScreen appears, choose More info → Run anyway.",
              },
              {
                title: "macOS",
                meta: "macOS 13+",
                text: "Download the universal .dmg, drag Veda into Applications and open it. The same app runs natively on Apple silicon and Intel.",
              },
              {
                title: "Linux",
                meta: "AppImage · .deb · .rpm",
                text: "Use the AppImage on any distro, or install the .deb on Ubuntu/Debian and the .rpm on Fedora. Mark the AppImage executable before launching it.",
              },
            ],
          },
          {
            type: "code",
            language: "bash",
            title: "Run the Linux AppImage",
            lines: [
              `chmod +x Veda-${siteConfig.release.version}-x86_64.AppImage`,
              `./Veda-${siteConfig.release.version}-x86_64.AppImage`,
            ],
          },
          {
            type: "tip",
            label: "Wayland note",
            text: "On Wayland desktops, Veda uses XWayland by default so playback and casting stay smooth.",
          },
        ],
      },
      {
        id: "web",
        heading: "Veda for Web",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "Open the Veda Web App in any current browser — Chrome, Edge, Safari or Firefox on a phone, tablet or computer. There is nothing to install and no account to create.",
              "The web app is perfect for shared computers and quick sessions. For direct local-folder access and background downloads, use the Android, TV or desktop apps.",
            ],
          },
        ],
      },
      {
        id: "requirements",
        heading: "What you need",
        blocks: [
          {
            type: "table",
            columns: ["Platform", "Minimum requirements"],
            rows: [
              ["Android", "Android 8.0+, 2 GB RAM, about 120 MB free space"],
              ["Android TV", "Android TV 9+, Google TV or Fire TV, d-pad remote"],
              ["Windows", "Windows 10 or 11 (64-bit), x64 or ARM64"],
              ["macOS", "macOS 13 Ventura or newer, Apple silicon or Intel"],
              ["Linux", "x64 distro with glibc 2.35+ (Ubuntu 22.04+, Debian 12+, Fedora 39+)"],
              ["Web", "A current Chrome, Edge, Safari or Firefox browser"],
            ],
          },
        ],
      },
    ],
    related: ["getting-started", "offline-downloads", "beta-updates"],
  },
  {
    slug: "adding-sources",
    number: "03",
    category: "library",
    title: "Add sources & providers",
    kicker: "Your library, your rules",
    summary:
      "Add local folders, network drives and trusted plugin sources from one calm place — and keep your library fresh automatically.",
    intro: [
      "Veda is a player at heart. It does not host, supply or bundle content of its own — you decide what it can see. That might be a folder on your device, a drive on your home network or a plugin source made by people you trust.",
      "Everything lives under Settings → Sources, and you can add, pause or remove a source at any time.",
    ],
    readTime: "4 min read",
    updated: "December 2026",
    sections: [
      {
        id: "source-types",
        heading: "Three kinds of source",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "Local folders",
                meta: "On this device",
                text: "Point Veda at a folder of films or series stored on your device. Files stay where they are — Veda only reads the folder you choose.",
              },
              {
                title: "Network drives",
                meta: "SMB · WebDAV · DLNA",
                text: "Connect a NAS, a shared computer folder or a media server on your home network. Veda indexes it over your local Wi-Fi or ethernet.",
              },
              {
                title: "Plugins & providers",
                meta: "Community sources",
                text: "Add a plugin repository URL or provider username you trust. Think of it like adding a repository on GitHub: copy the username or repo URL, paste it into Veda and confirm.",
              },
            ],
          },
        ],
      },
      {
        id: "add-provider",
        heading: "Add a plugin or provider source",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Find a source you trust",
                text: "Open the provider's repository page and copy either its GitHub repository URL or its username. Official and community sources work the same way.",
              },
              {
                title: "Open Settings → Sources → Plugins",
                text: "Tap the plus button and choose Add from URL or Add by username.",
              },
              {
                title: "Paste and confirm",
                text: "Enter the URL or username and press Confirm. Veda reads the source's manifest and shows what it wants to do before anything is enabled.",
              },
              {
                title: "Enable and refresh",
                text: "Flip the toggle beside the source. Its titles start appearing in Search and on Home as the catalogue indexes.",
              },
            ],
          },
          {
            type: "tip",
            label: "Respect creators and rules",
            text: "Only add sources and plugins you own, pay for or are otherwise authorised to use in your region. If a source is not working, the Network chapter walks through the likely causes.",
          },
        ],
      },
      {
        id: "manage-sources",
        heading: "Keep sources healthy",
        blocks: [
          {
            type: "bullets",
            items: [
              "Drag to reorder sources — the order controls which result wins when two sources return the same title.",
              "Long-press a source to scan it again, edit its details or show its logs.",
              "Turn a source off temporarily with its toggle instead of removing it; your settings stay intact.",
              "Removing a plugin source leaves nothing behind except your local watch history, which you can clear separately.",
            ],
          },
        ],
      },
    ],
    related: ["create-plugin", "local-content", "bypass-isp-blocking"],
  },
  {
    slug: "local-content",
    number: "04",
    category: "library",
    title: "Local content & folder structure",
    kicker: "Make your own files look native",
    summary:
      "Import movies and series from your device, get seasons grouped automatically, and name files so Veda matches them perfectly.",
    intro: [
      "Your own library deserves the same care as anything else. Import a folder once and Veda shows it with artwork, episode titles, season grouping and playback resume — just like a built-in catalogue.",
    ],
    readTime: "4 min read",
    updated: "December 2026",
    sections: [
      {
        id: "import",
        heading: "Import your folders",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Open Library",
                text: "Tap the Local content button in the top bar (or Import folder on desktop).",
              },
              {
                title: "Choose single or bulk import",
                text: "Use Single movie or series for one title folder, or Bulk import for a parent folder that holds many titles.",
              },
              {
                title: "Select the folder and allow access",
                text: "On Android, allow persistent access when prompted. Android blocks top-level system roots such as internal storage root or the root Downloads folder — create a subfolder like Media and pick that instead.",
              },
              {
                title: "Review and confirm",
                text: "Check the titles Veda recognised and tap Import. Artwork and metadata fill in automatically.",
              },
            ],
          },
        ],
      },
      {
        id: "structure",
        heading: "A folder layout that always works",
        blocks: [
          {
            type: "code",
            title: "Example library",
            language: "text",
            lines: [
              "Media/",
              "  Neon Dhara (2026)/",
              "    Neon Dhara (2026).mkv",
              "  Raag/",
              "    Season 1/",
              "      Raag S01E01.mkv",
              "      Raag S01E02.mkv",
              "    Season 2/",
              "      Raag S02E01.mkv",
            ],
            caption:
              "Bulk import scans each immediate subfolder as its own title. Loose video files directly inside the parent folder are grouped under the parent folder's name.",
          },
          {
            type: "bullets",
            items: [
              "Nested folders such as Season 1/Specials appear as extra seasons in the season dropdown.",
              "Season names sort naturally — Season 2 comes before Season 10.",
              "Supported video formats: .mkv, .mp4, .m4v, .avi, .mov, .webm, .ts, .m2ts, .mpeg, .mpg, .3gp, .wmv and .flv.",
            ],
          },
        ],
      },
      {
        id: "naming",
        heading: "Name episodes so Veda recognises them",
        blocks: [
          {
            type: "table",
            columns: ["Pattern", "Example filename", "Result"],
            rows: [
              ["S01E01 / s01e01", "Raag.S01E02.1080p.mkv", "Season 1, Episode 2"],
              ["S1 E01 / S01.E01", "Raag S1 E03.mkv", "Season 1, Episode 3"],
              ["1x01", "Raag 1x04.mkv", "Season 1, Episode 4"],
              ["Season folder only", "Season 2/Raag E05.mkv", "Season 2, Episode 5"],
            ],
          },
          {
            type: "tip",
            label: "Fix match",
            text: "If a title matches the wrong film, long-press it on Home or in Library and choose Fix match to search for the right one by name and year.",
          },
        ],
      },
    ],
    related: ["adding-sources", "subtitles-audio", "offline-downloads"],
  },
  {
    slug: "create-plugin",
    number: "05",
    category: "library",
    title: "Create a custom plugin",
    kicker: "Bring your own source",
    summary:
      "Learn how Veda plugins are structured, write a minimal source in a few lines, and test it safely before sharing.",
    intro: [
      "Plugins are small, sandboxed extensions that teach Veda how to read a catalogue, a folder layout or a service you are authorised to use. If you can write a little JavaScript or TypeScript, your first plugin is a weekend project.",
      "Plugins never receive access to your personal data unless you grant a permission explicitly, and they can be switched off or removed at any time.",
    ],
    readTime: "5 min read",
    updated: "December 2026",
    sections: [
      {
        id: "how-plugins-work",
        heading: "How plugins work",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "A plugin source is a small package with a manifest and one or more entry points. The manifest describes who made it, what kind of content it provides and which permissions it needs. Veda loads it in an isolated sandbox, so a misbehaving plugin cannot read your library or history.",
              "You can develop a plugin locally, load it from a folder or zip while building, and later publish it in a repository so people can add it with your URL or username — exactly like adding any other source.",
            ],
          },
          {
            type: "code",
            title: "veda.plugin.json",
            language: "json",
            lines: [
              "{",
              '  "id": "my-library",',
              '  "name": "My Library",',
              '  "version": "0.1.0",',
              '  "api": "veda-plugin@1",',
              '  "entry": "index.js",',
              '  "permissions": ["network:my-library.example"],',
              '  "capabilities": ["catalog", "stream"]',
              "}",
            ],
          },
        ],
      },
      {
        id: "minimal-plugin",
        heading: "Write a minimal plug-in",
        blocks: [
          {
            type: "code",
            title: "index.js",
            language: "ts",
            lines: [
              'import { defineSource } from "veda-plugin";',
              "",
              "export default defineSource({",
              '  id: "my-library",',
              "  async browse({ page = 1 }) {",
              "    const items = await fetchCatalog(page);",
              "    return items.map((item) => ({",
              "      id: item.id,",
              "      title: item.title,",
              "      year: item.year,",
              "      artwork: item.posterUrl,",
              "    }));",
              "  },",
              "  async resolve({ id, quality = \"auto\" }) {",
              "    return { sources: await resolveStream(id, quality) };",
              "  },",
              "});",
            ],
          },
          {
            type: "steps",
            items: [
              {
                title: "Create the folder",
                text: "Make a new folder with the manifest and index file shown above.",
              },
              {
                title: "Load it locally",
                text: "In Settings → Sources → Plugins, choose Add from file and pick the folder or zip. Veda runs it in development mode with clear logs.",
              },
              {
                title: "Test with a couple of queries",
                text: "Use the plugin's Test panel to check metadata, artwork URLs and playback resolution before you try it in the library.",
              },
            ],
          },
        ],
      },
      {
        id: "publish",
        heading: "Share it responsibly",
        blocks: [
          {
            type: "bullets",
            items: [
              "Keep permissions minimal — request only the domains your plugin actually calls.",
              "Never collect analytics, credentials or viewing history from people who install it.",
              "Tag releases with semantic versions and list breaking changes in your repository.",
              "Only build plugins for services and media you own or are authorised to access.",
            ],
          },
          {
            type: "tip",
            label: "Stuck?",
            text: "The community is full of plugin authors. Share what you are building and ask for a second pair of eyes — logs make it much easier to help.",
          },
        ],
      },
    ],
    related: ["adding-sources", "bypass-isp-blocking", "report-bugs"],
  },
  {
    slug: "cast-and-web-cast",
    number: "06",
    category: "watching",
    title: "Cast to your TV & Web Cast",
    kicker: "Palm to living room",
    summary:
      "Send any title to Google Cast or DLNA screens, keep the controls in your hand, or turn a TV browser into a Veda screen with Veda Cast.",
    intro: [
      "Casting with Veda feels like handing the story to the TV, not setting up a second device. Veda finds Google Cast and DLNA screens on your Wi-Fi automatically and connects in a tap.",
      "Already have a TV with a built-in browser? Open the Veda Cast receiver there and send titles from your phone — no app install on the TV required.",
    ],
    readTime: "4 min read",
    updated: "December 2026",
    sections: [
      {
        id: "before-you-cast",
        heading: "Before you cast",
        blocks: [
          {
            type: "bullets",
            items: [
              "Connect your phone and your TV or casting device to the same Wi-Fi network.",
              "For the smoothest 4K playback, prefer the 5 GHz band on both devices.",
              "Make sure the TV or Chromecast is awake and on the same Google or guest network that allows device discovery.",
            ],
          },
        ],
      },
      {
        id: "cast-from-app",
        heading: "Cast from the Veda app",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Open a title or start playback",
                text: "Tap the Cast icon at the top of any title page or inside the player.",
              },
              {
                title: "Pick your screen",
                text: "Choose your TV, Chromecast or DLNA display from the list. Veda connects and starts playing where you left off.",
              },
              {
                title: "Control it from your phone",
                text: "Change audio, subtitles, volume and episodes without touching the remote. Locking your phone or leaving the room does not stop the picture.",
              },
            ],
          },
        ],
      },
      {
        id: "web-cast-receiver",
        heading: "Turn a TV browser into a Veda screen",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Open Veda Cast on the TV",
                text: "On your TV or TV stick browser, open the Veda Cast receiver page. A four-digit pairing code appears on the big screen.",
              },
              {
                title: "Connect from your phone",
                text: "In Veda on your phone, tap Cast and choose Veda Cast (browser). Enter the code shown on the TV once.",
              },
              {
                title: "Press play and put your feet up",
                text: "Your phone becomes the remote while the TV browser plays the title. Audio and subtitles stay adjustable from the phone.",
              },
            ],
          },
          {
            type: "tip",
            label: "Try the receiver",
            text: "The Veda Cast receiver is live on this site — open /cast/receiver on any TV browser to see how it pairs.",
          },
        ],
      },
      {
        id: "cast-troubleshooting",
        heading: "If your TV is not listed",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "Nothing appears in the Cast list",
                text: "Confirm both devices are on the same Wi-Fi network, turn off client isolation (also called AP isolation) in your router settings, and relaunch Veda.",
              },
              {
                title: "It connected but the picture stutters",
                text: "Move both devices to the 5 GHz band or bring the phone closer to the router. For local files, a wired connection to the TV device is best.",
              },
              {
                title: "Tracks changed on the phone but not the TV",
                text: "Disconnect and reconnect the cast session, then choose the audio or subtitle track again once the title has started on the TV.",
              },
            ],
          },
        ],
      },
    ],
    related: ["troubleshooting", "bypass-isp-blocking", "getting-started"],
  },
  {
    slug: "offline-downloads",
    number: "07",
    category: "watching",
    title: "Downloads & offline viewing",
    kicker: "Flights, trains and dead zones",
    summary:
      "Save movies and full seasons in the quality you want, pause and resume freely, and play everything with no connection at all.",
    intro: [
      "Buffering is a choice, and Veda chooses not to. Tap Download on any title, choose how much space to spend, and Veda saves the video, audio and subtitles together so the whole experience travels with you.",
    ],
    readTime: "3 min read",
    updated: "December 2026",
    sections: [
      {
        id: "quality-presets",
        heading: "Pick your quality",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "Original",
                meta: "Up to 4K HDR",
                text: "The best picture your source offers. Great for tablets, laptops and TVs when you have space to spare.",
              },
              {
                title: "High",
                meta: "Up to 1080p",
                text: "A sharp, balanced download for most phones and commutes. Often half the size of Original.",
              },
              {
                title: "Saver",
                meta: "Up to 720p",
                text: "Small files that still look clean on a phone screen — ideal for long trips with limited storage.",
              },
            ],
          },
        ],
      },
      {
        id: "download",
        heading: "Download a title or a whole season",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Tap the download icon",
                text: "Find it on every movie and episode, or choose Download season on a series page.",
              },
              {
                title: "Choose quality and check the size",
                text: "Veda shows the estimated size before anything moves, and warns you if free space is running low.",
              },
              {
                title: "Keep using the app",
                text: "Downloads run in the background while you browse or watch something else. From Library → Downloads you can pause, resume, reorder or remove them.",
              },
            ],
          },
          {
            type: "tip",
            label: "Dropped connection?",
            text: "Downloads resume from where they stopped, so a tunnel or a flaky train Wi-Fi never wastes what has already been saved.",
          },
        ],
      },
      {
        id: "offline",
        heading: "Watching offline",
        blocks: [
          {
            type: "bullets",
            items: [
              "Downloads play completely offline, including multiple audio tracks and every subtitle you saved.",
              "Chosen audio and subtitle preferences travel with each download.",
              "Some sources set a licence window — if one applies, Veda tells you before saving and shows the expiry date on the download.",
              "On Android, downloads live inside Veda's storage. Removing the app removes them; sync them to desktop first if you want a copy.",
            ],
          },
        ],
      },
    ],
    related: ["cross-device-sync", "privacy-permissions", "install-every-screen"],
  },
  {
    slug: "subtitles-audio",
    number: "08",
    category: "watching",
    title: "Audio, subtitles & playback",
    kicker: "Watch it the way you hear it best",
    summary:
      "Switch audio and subtitle tracks mid-scene, load your own subtitle files, and fine-tune timing, size, colour and quality.",
    intro: [
      "Veda treats audio tracks and subtitles as first-class parts of the experience. Everything can be changed while the picture keeps rolling, and Veda remembers your choice for each title.",
    ],
    readTime: "3 min read",
    updated: "December 2026",
    sections: [
      {
        id: "tracks",
        heading: "Switch tracks mid-scene",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Open the player controls",
                text: "Tap the screen once while watching to bring up the controls.",
              },
              {
                title: "Choose Audio or Captions",
                text: "Tap the Audio button to pick from every embedded language track, or Captions to pick a subtitle track. Playback does not stop.",
              },
              {
                title: "Your choice sticks",
                text: "Veda remembers the audio track and subtitle style you picked for that title, and follows it across devices when sync is on.",
              },
            ],
          },
        ],
      },
      {
        id: "external-subtitles",
        heading: "Load your own subtitle file",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Put the file beside the video (optional)",
                text: "Name it the same as the video with a language suffix, such as Neon.Dhara.en.srt — Veda picks it up automatically on the next scan.",
              },
              {
                title: "Or choose it in the player",
                text: "Open Captions → Load subtitle file and select any .srt, .vtt or .ass file from your device.",
              },
              {
                title: "Search added folders",
                text: "From Settings → Playback → Subtitles, you can point Veda at folders where you keep extra subtitle files.",
              },
            ],
          },
        ],
      },
      {
        id: "subtitle-style",
        heading: "Fine-tune the picture and captions",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "Subtitle delay",
                meta: "±0.5 second steps",
                text: "If captions run early or late, open Captions → Subtitle delay and nudge them until the dialogue lines up. The offset is saved for that title.",
              },
              {
                title: "Size, colour & background",
                meta: "Accessibility",
                text: "Adjust caption size, text colour, background opacity and font weight from Settings → Playback → Subtitles.",
              },
              {
                title: "Quality",
                meta: "4K HDR · 1080p · Auto",
                text: "Pick a fixed quality or let Auto adapt smoothly. Veda lowers resolution before it ever lets playback stall.",
              },
            ],
          },
          {
            type: "tip",
            label: "Best picture",
            text: "Original quality is used whenever your device and connection support it. If seeking feels sluggish on a slow network, switch quality to Auto.",
          },
        ],
      },
    ],
    related: ["local-content", "troubleshooting", "external-player"],
  },
  {
    slug: "external-player",
    number: "09",
    category: "watching",
    title: "External player & downloader",
    kicker: "Hand off when you want to",
    summary:
      "If Veda's built-in player or downloader is not the right fit for a particular file, hand playback or downloads to an installed app you trust.",
    intro: [
      "Veda's built-in player handles almost everything beautifully. But some formats, devices or personal workflows work better in another app — and Veda lets you hand off without friction.",
      "Once enabled, supported apps appear automatically whenever you trigger playback or download, or when you long-press the play or download button.",
    ],
    readTime: "2 min read",
    updated: "December 2026",
    sections: [
      {
        id: "enable",
        heading: "Turn on external apps",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Open Settings → Preferences",
                text: "Find the External player and External downloader options.",
              },
              {
                title: "Enable the hand-off",
                text: "Turn on the app switcher for playback, downloads, or both.",
              },
              {
                title: "Long-press for choices",
                text: "In the library or player, long-press the Play or Download button to pick an installed app instead of the default.",
              },
            ],
          },
        ],
      },
      {
        id: "recommended",
        heading: "Recommended apps",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "VLC media player",
                meta: "Recommended player",
                text: "Plays practically any codec and container, and supports network streams, subtitle files and audio track switching.",
              },
              {
                title: "Free Download Manager (FDM)",
                meta: "Recommended downloader",
                text: "Handles large downloads reliably with resume support and bandwidth control. Any download manager Android recognises will appear in the list.",
              },
              {
                title: "Your file manager",
                meta: "Save anywhere",
                text: "Hand a download to a file manager to choose exactly where the file lands on shared storage.",
              },
            ],
          },
        ],
      },
      {
        id: "note",
        heading: "Good to know",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "When you hand a stream to an external app, Veda passes the resolved media link only — your library and watch history stay in Veda. Progress made in the external player will not always sync back, so resume in Veda can be a few minutes behind.",
            ],
          },
        ],
      },
    ],
    related: ["subtitles-audio", "troubleshooting", "offline-downloads"],
  },
  {
    slug: "bypass-isp-blocking",
    number: "10",
    category: "network",
    title: "Provider not loading? Network & DNS fixes",
    kicker: "When a source works for others but not for you",
    summary:
      "Start with the options built into Veda — DNS, Anti-DPI and WARP modes — then try external network tools only if those do not help.",
    intro: [
      "If a provider or plugin loads for other people but not for you, local DNS settings or network filtering are usually the cause. Veda includes three built-in network modes that only change how Veda connects — nothing else on your device is affected.",
      "Try them in the order below. Only move on to the external options if the built-in modes do not solve it.",
    ],
    readTime: "5 min read",
    updated: "December 2026",
    sections: [
      {
        id: "built-in",
        heading: "Built into Veda (recommended)",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "Change DNS",
                meta: "DNS over HTTPS",
                text: "Helps when your network's DNS cannot resolve the provider's website. Android & TV: Settings → Network → set DNS over HTTPS to Cloudflare or Google. Desktop: Settings → Preferences → DNS over HTTPS.",
              },
              {
                title: "Turn on Anti-DPI mode",
                meta: "ByeDPI inside Veda",
                text: "Helps when network filtering interferes with connections, without a VPN. Android & TV: Settings → Network → Anti-DPI Mode. Desktop: Settings → Preferences → Anti-DPI Mode. It does not help when the destination IP address itself is unreachable.",
              },
              {
                title: "Turn on WARP mode",
                meta: "Cloudflare WARP",
                text: "Routes Veda's own traffic through Cloudflare WARP when a direct connection fails. Android & TV: Settings → Network → WARP Mode. Desktop: Settings → Preferences → Cloudflare WARP Mode.",
              },
            ],
          },
          {
            type: "tip",
            label: "One at a time",
            text: "Enable one mode, fully close and reopen Veda, then try the provider again before stacking options. If one mode makes things worse, switch it off before trying the next.",
          },
        ],
      },
      {
        id: "android-private-dns",
        heading: "External option 1: Android Private DNS",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Open Android network settings",
                text: "Go to Settings → Network & Internet → Advanced → Private DNS.",
              },
              {
                title: "Choose a provider hostname",
                text: "Select Private DNS provider hostname and enter one.one.one.one, then tap Save. You can also use a family-safe DNS hostname if you prefer filtering.",
              },
              {
                title: "Return to Veda and test",
                text: "Open the provider again. If it loads now, DNS resolution was the blocker.",
              },
            ],
          },
        ],
      },
      {
        id: "external-tools",
        heading: "External options 2 & 3",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "Use the ByeDPI app",
                meta: "If Private DNS alone does not work",
                text: "Install ByeDPI from its official GitHub releases page, open it, tap Connect, then test the provider in Veda. This applies system-wide, so remember it is running.",
              },
              {
                title: "Use the Cloudflare WARP app",
                meta: "Last resort",
                text: "Install the official Cloudflare WARP app and connect. If WARP solves it, you can usually switch back to the built-in WARP mode in Veda later and remove the external app.",
              },
            ],
          },
        ],
      },
      {
        id: "still-stuck",
        heading: "Still not loading?",
        blocks: [
          {
            type: "bullets",
            items: [
              "Confirm the provider works for someone else on a different network — that tells you whether the issue is local.",
              "Check the provider's own status page or community thread before changing anything else.",
              "Capture an app log from Settings → About & updates → Troubleshooting and attach it when you ask for help.",
              "If the destination IP address is unreachable, in-app modes will not help; try a different network or your mobile data to confirm.",
            ],
          },
        ],
      },
    ],
    related: ["adding-sources", "report-bugs", "troubleshooting"],
  },
  {
    slug: "cross-device-sync",
    number: "11",
    category: "network",
    title: "Cross-device sync with Syncthing",
    kicker: "Keep Android and desktop in step",
    summary:
      "Sync watch progress, downloads and My List changes between Veda on Android and Veda on desktop by sharing a download folder.",
    intro: [
      "Veda's sync is folder-based and private: you choose where downloads and app data live, then use a tool you trust — such as Syncthing — to keep that folder identical on every device. No Veda server sits in the middle.",
    ],
    readTime: "4 min read",
    updated: "December 2026",
    sections: [
      {
        id: "set-folders",
        heading: "Set the download folder on both devices",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "On Android",
                text: "Open Veda → Settings → Downloads → Download location. Pick a folder and allow access when Android asks.",
              },
              {
                title: "On desktop",
                text: "Open Veda → Settings → Download directory. Choose a folder where Veda can read and write freely.",
              },
            ],
          },
        ],
      },
      {
        id: "syncthing",
        heading: "Connect both folders with Syncthing",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Install Syncthing on both devices",
                text: "Get Syncthing for Android and for Windows, macOS or Linux, then open it on both.",
              },
              {
                title: "Pair the devices",
                text: "Add each device in the other's Syncthing panel and accept the connection request.",
              },
              {
                title: "Share the folder",
                text: "Add the Android Veda download folder in Syncthing, share it with your desktop, and accept it using the desktop Veda download folder as its local destination.",
              },
              {
                title: "Wait for up to date",
                text: "Keep Syncthing running until both sides show Up to date. Open Veda on both devices to see synced downloads, My List changes and playback progress.",
              },
            ],
          },
          {
            type: "tip",
            label: "Keep it tidy",
            text: "Avoid editing or deleting files inside the synced folder while a sync is in progress. Let Syncthing finish first, then manage downloads from inside Veda.",
          },
        ],
      },
      {
        id: "what-syncs",
        heading: "What syncs and what stays local",
        blocks: [
          {
            type: "bullets",
            items: [
              "Synced: download files, watch progress, My List changes and associated metadata.",
              "Stays local: your source list, device-specific playback settings and anything you have not placed in the shared folder.",
              "You can stop syncing at any time by removing the shared folder in Syncthing — Veda keeps working offline.",
            ],
          },
        ],
      },
    ],
    related: ["offline-downloads", "privacy-permissions", "adding-sources"],
  },
  {
    slug: "privacy-permissions",
    number: "12",
    category: "privacy",
    title: "Privacy & permissions",
    kicker: "Local-first by architecture",
    summary:
      "What Veda stores, why each permission is requested, and how to clear your history, devices or profile in a tap.",
    intro: [
      "Veda does not need to know who you are to play your media. There are no advertising trackers, no analytics SDKs and no shadow profiles — your library, watch history and preferences are stored on your device.",
    ],
    readTime: "3 min read",
    updated: "December 2026",
    sections: [
      {
        id: "what-stays-local",
        heading: "What stays on your device",
        blocks: [
          {
            type: "bullets",
            items: [
              "Your source list, library index, artwork cache and plugin settings.",
              "Watch progress, My List and viewing history.",
              "Playback preferences such as quality, audio language and subtitle style.",
              "Logs, which never leave the app unless you choose to export them.",
            ],
          },
          {
            type: "paragraphs",
            paragraphs: [
              "If you turn on cross-device sync, only the minimum data needed to resume playback and align your list is shared between your own devices. Nothing is sent to Veda.",
            ],
          },
        ],
      },
      {
        id: "permissions",
        heading: "Permissions in plain language",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "Files & media",
                meta: "Read only the folders you pick",
                text: "Used to read the folders you import and to save downloads. Veda does not scan the rest of your device.",
              },
              {
                title: "Network & local network",
                meta: "Talk to your own sources",
                text: "Used to reach your sources, fetch artwork and metadata, check for updates and discover cast devices on your Wi-Fi.",
              },
              {
                title: "Notifications",
                meta: "Optional",
                text: "Used only for download completion and release alerts. Downloads work fine if you decline it.",
              },
              {
                title: "Nearby devices",
                meta: "Casting only",
                text: "Requested on Android when you first open the Cast picker so Veda can find Google Cast and DLNA screens.",
              },
            ],
          },
        ],
      },
      {
        id: "clear-data",
        heading: "Clear or reset your data",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Open Settings → Privacy",
                text: "You will find controls for watch history, My List, synced devices and local profile data.",
              },
              {
                title: "Choose what to clear",
                text: "Clear watch history on its own, remove a synced device, or reset your local profile completely.",
              },
              {
                title: "Uninstall for a clean slate",
                text: "Uninstalling Veda removes its local library data, downloads and preferences from that device.",
              },
            ],
          },
          {
            type: "tip",
            label: "Read the policy",
            text: "The full Privacy Policy for this website and the Veda app lives at /privacy. It is written in the same plain language as this guide.",
          },
        ],
      },
    ],
    related: ["getting-started", "report-bugs", "cross-device-sync"],
  },
  {
    slug: "beta-updates",
    number: "13",
    category: "privacy",
    title: "Beta channel & updates",
    kicker: "Try what is next, safely",
    summary:
      "Switch between Stable and Beta builds, back up first, and know exactly how to return to Stable if a beta misbehaves.",
    intro: [
      "Stable is the default and what most people should run. Beta is for people who enjoy testing upcoming features and fixes early and do not mind the occasional rough edge.",
    ],
    readTime: "4 min read",
    updated: "December 2026",
    sections: [
      {
        id: "channels",
        heading: "Stable vs. Beta",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "Stable",
                meta: "Default",
                text: "Checks only the latest full public release. Everything has been tested by the community before it reaches you.",
              },
              {
                title: "Beta",
                meta: "Stable + pre-releases",
                text: "Includes stable releases and GitHub prereleases. On Android phones (not Android TV), Beta also includes nightly builds.",
              },
            ],
          },
          {
            type: "tip",
            label: "Back up first",
            text: "Beta and nightly builds can occasionally introduce regressions. Export a backup before switching: Settings → Data management on Android, or Settings → About → Backup on desktop.",
          },
        ],
      },
      {
        id: "opt-in-android",
        heading: "Opt in on Android & Android TV",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Use the direct APK build",
                text: "In-app update controls appear on the direct APK build. Google Play builds update through the Play Store and hide these controls.",
              },
              {
                title: "Open Settings → About & updates",
                text: "Tap Update channel and choose Beta to receive stable releases and prereleases.",
              },
              {
                title: "Keep updates automatic (optional)",
                text: "Leave Check on startup and Download updates enabled so Veda prompts and downloads matching updates inside the app.",
              },
              {
                title: "Check for updates",
                text: "Tap Check for updates to pull the newest matching release immediately. The first update install may ask you to allow installs from Veda.",
              },
            ],
          },
        ],
      },
      {
        id: "back-to-stable",
        heading: "Switching back to Stable",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Change the channel",
                text: "Go to Settings → About & updates → Update channel and pick Stable. Veda stays on your installed build until a newer stable release has a higher version number.",
              },
              {
                title: "Or downgrade immediately",
                text: "Export a backup from Settings → Data management, uninstall the beta build, install the latest stable APK from the Download page, then restore your backup.",
              },
            ],
          },
        ],
      },
      {
        id: "store-builds",
        heading: "Desktop & store builds",
        blocks: [
          {
            type: "bullets",
            items: [
              "Desktop apps show the same Update channel control under Settings → About.",
              "Google Play (Android) and store builds are updated by their store; beta programs there are managed by the store listing.",
              "Every release, including betas, is listed on the Changelog page with full notes.",
            ],
          },
        ],
      },
    ],
    related: ["report-bugs", "cross-device-sync", "install-every-screen"],
  },
  {
    slug: "report-bugs",
    number: "14",
    category: "fixes",
    title: "Report bugs with app logs",
    kicker: "Clean logs get fixes out in days",
    summary:
      "Attach a privacy-filtered log to every report. Clear old entries, enable detailed logging, reproduce once, and export straight away.",
    intro: [
      "The single fastest way to get a playback error, crash or casting issue fixed is to attach a clean app log. It takes under a minute and saves hours of guessing.",
      "Detailed logs are privacy-filtered and automatically turn off after 24 hours.",
    ],
    readTime: "3 min read",
    updated: "December 2026",
    sections: [
      {
        id: "android-logs",
        heading: "Capture logs on Android (phone & tablet)",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Open Settings → About & updates",
                text: "On Google Play builds this may be labelled About Veda. Scroll down to Troubleshooting.",
              },
              {
                title: "Clear old logs, then enable Detailed logging",
                text: "Clear logs removes unrelated history from earlier sessions. Detailed logging records debug-level events and raises the rolling limit from about 500 KB to 2 MB — it turns itself off after 24 hours.",
              },
              {
                title: "Reproduce the problem once",
                text: "Return to where the issue happens and repeat the exact steps: open the title, start playback, trigger a cast or download, or reproduce the crash.",
              },
              {
                title: "Export immediately",
                text: "Go straight back to Settings → About & updates → Troubleshooting and tap Export logs to save or share the file. Toggle Detailed logging off when you are done.",
              },
            ],
          },
          {
            type: "tip",
            label: "Android TV note",
            text: "The in-app Troubleshooting log controls are currently shown on phones and tablets, not Android TV. For TV-only bugs, describe your TV model, Android TV version and exact steps in the report.",
          },
        ],
      },
      {
        id: "desktop-logs",
        heading: "Capture logs on desktop",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Open Settings → About",
                text: "Scroll to the About section and turn on Detailed Logging. This raises the rolling limit from about 500 KB to 4 MB and switches off after 24 hours.",
              },
              {
                title: "Reproduce the error straight away",
                text: "Fresh events are appended with UTC timestamps. The export automatically prepends OS, WebView, FFmpeg and (on Linux) display session and GStreamer details.",
              },
              {
                title: "Export the log file",
                text: "Return to Settings → About, choose Export logs and save the file. Attach it to your report.",
              },
            ],
          },
        ],
      },
      {
        id: "good-report",
        heading: "What to include in your report",
        blocks: [
          {
            type: "bullets",
            items: [
              "The exact steps you took, in order, and what you expected to happen.",
              "App version (Settings → About) and your device, OS version and chip if you know it.",
              "The title or source involved, and whether it was casting, downloading or local playback.",
              "The exported log file, plus a screenshot or short screen recording if the issue is visual.",
              "For network or provider issues, mention whether the provider works for other people and which network fixes you already tried.",
            ],
          },
          {
            type: "tip",
            label: "Where to send it",
            text: "Share logs and reproduction steps in the Veda Community or open an issue on GitHub. Both links live on the Community page.",
          },
        ],
      },
    ],
    related: ["beta-updates", "bypass-isp-blocking", "troubleshooting"],
  },
  {
    slug: "troubleshooting",
    number: "15",
    category: "fixes",
    title: "Troubleshooting common snags",
    kicker: "Quick fixes for the things people ask most",
    summary:
      "The ten snags we hear about most — buffering, casting, subtitles, downloads, metadata and more — and the simple fixes that solve almost all of them.",
    intro: [
      "Before you capture a log or ask for help, run through the matching fix below. Most issues come down to a network mode, a quality setting or a source that needs a refresh.",
    ],
    readTime: "5 min read",
    updated: "December 2026",
    sections: [
      {
        id: "playback",
        heading: "Playback & buffering",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "A title keeps buffering",
                meta: "Playback",
                text: "Open Settings → Playback and switch preferred quality to Auto. If casting, move your phone closer to the router or put both devices on the 5 GHz band. Local files play best from a wired or 5 GHz connection.",
              },
              {
                title: "External player works when Veda's does not",
                meta: "Codec issue",
                text: "Enable External player in Settings → Preferences, then long-press Play to hand that file to VLC or another installed player. This is usually a container or audio codec edge case.",
              },
              {
                title: "Quality drops too often",
                meta: "Network",
                text: "Lock quality to High or Saver instead of Auto for a steady picture, or switch the source or download the title for offline playback.",
              },
            ],
          },
        ],
      },
      {
        id: "casting",
        heading: "Casting & web receiver",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "My TV is not showing in the Cast list",
                meta: "Discovery",
                text: "Confirm both devices are on the same Wi-Fi, turn off AP/client isolation on your router, and relaunch Veda. On Android TV, make sure the built-in Chromecast or DLNA service is awake.",
              },
              {
                title: "Veda Cast pairing code does not work",
                meta: "Web cast",
                text: "Make sure the TV browser page is still open and both devices are on the same network. Refresh the receiver page to get a fresh code, then enter it within a minute.",
              },
              {
                title: "Cast stops when I lock my phone",
                meta: "Background",
                text: "Disable battery optimisation for Veda in Android settings, and keep the phone on the same Wi-Fi network instead of switching to mobile data.",
              },
            ],
          },
        ],
      },
      {
        id: "subtitles-downloads",
        heading: "Subtitles, metadata & downloads",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "Subtitles are out of sync",
                meta: "Captions",
                text: "While a title plays, open Captions → Subtitle delay and nudge it forward or back in 0.5-second steps until the dialogue lines up. Veda remembers the offset for that title.",
              },
              {
                title: "A download stopped halfway",
                meta: "Downloads",
                text: "Open Library → Downloads, tap the paused item and choose Resume. Downloads continue from where they stopped, even after a network drop or app restart.",
              },
              {
                title: "Metadata or artwork looks wrong",
                meta: "Library",
                text: "Long-press the title (or right-click on desktop) and choose Fix match. For a local folder, refresh the source from Settings → Sources so Veda rescans it in the background.",
              },
              {
                title: "A source or provider is not loading",
                meta: "Network",
                text: "Try the built-in network modes first — DNS over HTTPS, Anti-DPI and WARP Mode — one at a time. The Network chapter explains each and when to use it.",
              },
            ],
          },
        ],
      },
      {
        id: "web-app",
        heading: "Web app & local library",
        blocks: [
          {
            type: "options",
            items: [
              {
                title: "The web app will not connect to my local library",
                meta: "Browsers",
                text: "Browsers can only reach local sources over HTTPS or localhost. Open Veda over a secure connection, or use the desktop app for direct local-folder access.",
              },
              {
                title: "My list or progress is not on another device",
                meta: "Sync",
                text: "Check that you are using the same Veda library or shared folder on both devices, and follow the Cross-device sync chapter if you have not linked a download folder yet.",
              },
              {
                title: "Still stuck?",
                meta: "Get help",
                text: "Export a log from Settings → About & updates → Troubleshooting and share it in the community. Include the steps that reproduce the problem.",
              },
            ],
          },
        ],
      },
    ],
    related: ["report-bugs", "bypass-isp-blocking", "cast-and-web-cast"],
  },
];

export function getGuideChapter(slug: string): GuideChapter | undefined {
  return guideChapters.find((chapter) => chapter.slug === slug);
}

export function getGuideCategory(id: GuideCategoryId) {
  return guideCategories.find((category) => category.id === id);
}

export const guideToc = guideChapters.map((chapter) => ({
  slug: chapter.slug,
  number: chapter.number,
  title: chapter.title,
  category: chapter.category,
}));

export const guideStats = {
  chapters: guideChapters.length,
  categories: guideCategories.length,
  readTime: "About 50 minutes end to end",
};

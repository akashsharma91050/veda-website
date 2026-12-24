import type { FeatureId } from "./content";

export type FeatureDetail = {
  id: FeatureId;
  index: string;
  title: string;
  kicker: string;
  summary: string;
  lead: string;
  overview: string[];
  highlights: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  tip: string;
  stat: { value: string; label: string };
  related: FeatureId[];
};

/**
 * Long-form content for each of the six Veda pillars.
 * Used by the /features overview and the dedicated /features/[slug] pages.
 */
export const featureDetails: FeatureDetail[] = [
  {
    id: "streaming",
    index: "01",
    title: "Free Streaming",
    kicker: "Zero subscriptions",
    summary:
      "No subscriptions, no rentals, no asterisks. One calm library for everything you are entitled to watch.",
    lead: "Veda turns the folders, drives, sources and plugins you already use into one gorgeous, instant library — with nothing between you and the first frame.",
    overview: [
      "Most streaming apps treat you as inventory: another subscription to upsell, another trailer to sit through, another paywall between you and the ending. Veda is the opposite. It is a player and a library first — you point it at what you own, subscribe to or are authorised to access, and it handles the rest.",
      "Every title gets artwork, metadata, audio tracks and subtitles automatically. Browsing feels like a premium service, playback starts in a blink, and there is no premium tier hiding the features you actually want. Free means free.",
    ],
    highlights: [
      {
        title: "No paywalls or hidden tiers",
        text: "Every feature — casting, downloads, subtitles, plugins — is part of the same app. There is no 'Pro' wall.",
      },
      {
        title: "Instant start, smooth seeking",
        text: "Smart buffering starts playback in under a second and keeps scrubbing responsive even on 4K HDR titles.",
      },
      {
        title: "A library that organises itself",
        text: "Artwork, synopsis, cast, ratings and episode order are matched automatically, with a one-tap fix when a match is off.",
      },
      {
        title: "Resume everything",
        text: "Playback position, audio track and subtitle choice are remembered per title and follow you across devices.",
      },
    ],
    steps: [
      {
        title: "Install or open Veda",
        text: "Grab the app for Android, Android TV, Windows, macOS or Linux — or open the web app in any modern browser.",
      },
      {
        title: "Point it at your library",
        text: "Add folders, a network drive or a plugin source from Settings → Sources. Veda scans quietly in the background.",
      },
      {
        title: "Press play",
        text: "Pick anything from the home rails and start watching. Change quality, audio or subtitles while the picture keeps rolling.",
      },
    ],
    tip: "Add a folder once and Veda keeps watching it — new files appear in your library automatically with fresh artwork and metadata.",
    stat: { value: "0", label: "subscriptions, forever" },
    related: ["plugins", "offline"],
  },
  {
    id: "privacy",
    index: "02",
    title: "Privacy Focused",
    kicker: "Local-first by design",
    summary:
      "No trackers, no ad IDs, no watching the watcher. Your viewing life stays yours.",
    lead: "Veda is built local-first: your library, history, watchlist and preferences live on your device, not in someone else's profile of you.",
    overview: [
      "You should not have to trade your viewing habits for a nice interface. Veda ships without advertising SDKs, third-party trackers or data brokers. There is no account maze and nothing to sign up for just to press play.",
      "If you turn on sync, only the minimum needed to resume a title and align your list is encrypted in transit. Everything else — sources, watch history, downloads, preferences — stays on your device, and you can wipe it at any moment from Settings → Privacy.",
    ],
    highlights: [
      {
        title: "Zero trackers, zero ad IDs",
        text: "No analytics SDKs are baked into the app, so what you watch never becomes someone's product.",
      },
      {
        title: "On-device history & watchlist",
        text: "Your progress and My List are stored locally and synced only when you ask them to be.",
      },
      {
        title: "Transparent permissions",
        text: "Storage, local network and notifications are requested only when a feature needs them — and explained in plain language.",
      },
      {
        title: "One-tap clear",
        text: "Clear watch history, remove backed-up devices or reset your local profile whenever you like.",
      },
    ],
    steps: [
      {
        title: "Stay local by default",
        text: "Open Veda and start watching. Nothing leaves your device unless you enable cross-device sync.",
      },
      {
        title: "Tune permissions your way",
        text: "Grant only what you are comfortable with. Downloads work offline without any notification permission.",
      },
      {
        title: "Clear anything, any time",
        text: "Settings → Privacy lets you erase history, disconnect devices or delete your local profile instantly.",
      },
    ],
    tip: "This website follows the same rule: no advertising cookies, no cross-site pixels and no third-party trackers.",
    stat: { value: "0", label: "trackers in the app or site" },
    related: ["plugins", "offline"],
  },
  {
    id: "cast",
    index: "03",
    title: "Cast to Your TV",
    kicker: "Palm to living room",
    summary:
      "Send any title to Google Cast or DLNA screens in a tap — and keep the controls in your hand.",
    lead: "Your phone becomes the remote you never lose. Cast in one tap and switch audio, subtitles and episodes while the picture plays on the big screen.",
    overview: [
      "Casting should feel like handing the story to the TV, not setting up a second device. Veda finds Google Cast and DLNA screens on your Wi-Fi automatically and connects in one tap — no menus, no pairing codes to type.",
      "Once connected, audio and subtitle tracks stay under your thumb on the phone while playback runs on the TV. Lock your phone, wander to the kitchen, and the film keeps going. When you are back, the controls are right where you left them.",
    ],
    highlights: [
      {
        title: "Google Cast & DLNA built in",
        text: "Works with Chromecast, Google TV, Android TV, Fire TV and DLNA-capable televisions on the same network.",
      },
      {
        title: "Tracks in your hand",
        text: "Switch embedded or external audio and subtitles from the phone without interrupting the picture.",
      },
      {
        title: "Lock and let it play",
        text: "Playback continues on the TV after you lock your phone or close the app.",
      },
      {
        title: "Instant resume",
        text: "Move a title from phone to TV mid-scene and pick up from the exact second you left.",
      },
    ],
    steps: [
      {
        title: "Join the same Wi-Fi",
        text: "Make sure your phone and your TV or casting device are on the same network.",
      },
      {
        title: "Tap the Cast icon",
        text: "Find it on any title page or inside the player, then choose your screen from the list.",
      },
      {
        title: "Control it from your phone",
        text: "Adjust audio, subtitles, volume and episodes while the big screen does the heavy lifting.",
      },
    ],
    tip: "If your TV does not appear, turn off client isolation on your router and prefer the 5 GHz band for smoother casting.",
    stat: { value: "1 tap", label: "from phone to TV" },
    related: ["streaming", "offline"],
  },
  {
    id: "plugins",
    index: "04",
    title: "Create Custom Plugins",
    kicker: "Bring your own sources",
    summary:
      "Write your own plugins, or add plugin sources made by people you trust. If it belongs to you, Veda plays it beautifully.",
    lead: "Veda is a player at heart — extensible, open and yours to shape. Add local folders, WebDAV shares, DLNA servers or community plugin sources in seconds.",
    overview: [
      "Every library is different, so Veda does not force one. Alongside local folders and network drives, you can add plugin sources: small extensions that teach Veda how to read a catalogue, a folder layout or a service you are authorised to use.",
      "Plugins are sandboxed and easy to manage. Paste a source URL or install a plugin file from someone you trust, toggle it on or off from Settings → Sources, and remove it without leaving anything behind. Developers get a documented API to build their own.",
    ],
    highlights: [
      {
        title: "Plugins as sources",
        text: "Add a plugin repository URL or a local plugin file, then enable it with a single toggle.",
      },
      {
        title: "Sandboxed by default",
        text: "Plugins run isolated from your personal data and ask only for the access they need.",
      },
      {
        title: "Local, WebDAV, DLNA, SMB",
        text: "Four first-class source types built in — no plugin required for your own storage.",
      },
      {
        title: "Open plugin API",
        text: "A small, typed contract with a starter template makes your first plugin a weekend project.",
      },
    ],
    steps: [
      {
        title: "Open Settings → Sources",
        text: "You will find three calm sections: Local folders, Network drives and Plugins.",
      },
      {
        title: "Add your source",
        text: "Choose a folder, enter an SMB/WebDAV address, or paste a plugin source URL you trust.",
      },
      {
        title: "Enable and refresh",
        text: "Flip the toggle beside its name and Veda indexes the new titles with artwork and metadata automatically.",
      },
    ],
    tip: "Only add sources and plugins you own or are authorised to use. Veda does not host, supply or endorse third-party content.",
    stat: { value: "4+", label: "source types built in" },
    related: ["privacy", "streaming"],
  },
  {
    id: "offline",
    index: "05",
    title: "Offline Downloading",
    kicker: "Flights, trains, dead zones",
    summary:
      "Save movies and full seasons in the quality you want, then play them anywhere with no connection at all.",
    lead: "Tap download on any title and choose your quality. Veda saves the video, audio and subtitles together so the whole experience goes offline with you.",
    overview: [
      "Buffering is a choice, and Veda chooses not to. Download a film or an entire season in Original, High or Saver quality; Veda shows you the estimated size before a single byte moves.",
      "Connections drop, so downloads resume right where they stopped. Pause and continue whenever you like, queue multiple titles, and manage everything from Library → Downloads. Playback works fully offline — including multi-language audio and subtitles.",
    ],
    highlights: [
      {
        title: "Three quality presets",
        text: "Original (up to 4K HDR), High (great on a tablet) and Saver (tiny, still sharp on a phone).",
      },
      {
        title: "Queue, pause, resume",
        text: "Background downloads keep going while you watch something else, and resume after a dropout.",
      },
      {
        title: "Whole seasons in one tap",
        text: "Download a single episode or the entire season, and Veda keeps episode order tidy.",
      },
      {
        title: "Subtitles travel too",
        text: "Chosen audio tracks and subtitle files are saved alongside the video for true offline playback.",
      },
    ],
    steps: [
      {
        title: "Tap the download icon",
        text: "You will find it on every movie and episode, or choose Download season on a series page.",
      },
      {
        title: "Pick your quality",
        text: "Choose Original, High or Saver and check the estimated size before starting.",
      },
      {
        title: "Manage from Library → Downloads",
        text: "Pause, resume, play early or remove downloads any time — even with no signal.",
      },
    ],
    tip: "Veda keeps an eye on free space and warns you before a large download fills your device.",
    stat: { value: "100%", label: "playable with no signal" },
    related: ["streaming", "cast"],
  },
  {
    id: "community",
    index: "06",
    title: "Community",
    kicker: "Built with the people who watch",
    summary:
      "Share setups, swap recommendations, test beta builds and help shape what Veda becomes next.",
    lead: "Veda grows in the open. Contributors write code, design details, squash bugs and help people in the community — and every release carries their fingerprints.",
    overview: [
      "Good software is a conversation. The community is where new ideas are floated, early builds are tested and problems are tracked down with app logs instead of guesswork.",
      "You do not need to write a line of code to take part. Share a setup that works well, answer a question in the forum, vote on what gets built next or simply tell a friend who loves films. Every bit makes Veda better.",
    ],
    highlights: [
      {
        title: "Open development",
        text: "Follow releases, read the changelog and see exactly what changed in every version.",
      },
      {
        title: "Beta channel",
        text: "Opt in from Settings → Updates to try upcoming features before they reach the stable build.",
      },
      {
        title: "Logs that fix bugs faster",
        text: "Export a privacy-filtered app log from Settings → About and attach it to a report in one tap.",
      },
      {
        title: "Contributors get credit",
        text: "Designers, developers, testers and translators are celebrated on every release.",
      },
    ],
    steps: [
      {
        title: "Say hello",
        text: "Join the Veda community to ask questions, share your setup and meet other film lovers.",
      },
      {
        title: "Try a beta build",
        text: "Switch your update channel to Beta and send feedback on what you find.",
      },
      {
        title: "Spread the story",
        text: "Share Veda with a friend who loves movies — it is the most valuable way to help.",
      },
    ],
    tip: "Found a bug? Note the steps, capture a log from Settings → About and attach it — clean logs get fixes out in days.",
    stat: { value: "2.4k+", label: "film lovers in the community" },
    related: ["privacy", "streaming"],
  },
];

export function getFeatureDetail(id: string): FeatureDetail | undefined {
  return featureDetails.find((feature) => feature.id === id);
}

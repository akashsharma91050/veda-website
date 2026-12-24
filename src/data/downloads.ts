import { siteConfig } from "@/config/site";

export type PlatformIconKey =
  | "android"
  | "tv"
  | "play"
  | "windows"
  | "apple"
  | "linux"
  | "globe";

export type DownloadLinkKey =
  | "apk"
  | "apkTv"
  | "playStore"
  | "windows"
  | "windowsArm"
  | "macos"
  | "linux"
  | "webApp";

/** Resolves an env-driven download URL, applying the sensible fallbacks. */
export function resolveDownloadHref(key: DownloadLinkKey): string {
  const links = siteConfig.links;
  if (key === "apkTv") return links.apkTv || links.apk;
  if (key === "webApp") return links.webApp || "/web-app";
  return links[key];
}

export type DownloadOption = {
  id: string;
  label: string;
  detail: string;
  meta: string;
  /** Internal link (e.g. a guide or feature page). Takes priority over linkKey. */
  href?: string;
  linkKey?: DownloadLinkKey;
  fallback: string;
  icon: PlatformIconKey;
  badge?: string;
};

export type DownloadGroup = {
  id: "mobile" | "tv" | "desktop" | "web";
  eyebrow: string;
  title: string;
  description: string;
  icon: PlatformIconKey;
  options: DownloadOption[];
  note: string;
};

export const downloadGroups: DownloadGroup[] = [
  {
    id: "mobile",
    eyebrow: "Phones & tablets",
    title: "Veda for Android",
    description:
      "One universal build for every Android phone and tablet — fast, remote-ready and tuned for one-handed browsing.",
    icon: "android",
    note: `Requires Android 8.0 or newer. Size is about ${siteConfig.release.size}.`,
    options: [
      {
        id: "android-apk",
        label: "Download APK",
        detail: "Universal build · Android 8.0+",
        meta: `v${siteConfig.release.version} · ${siteConfig.release.size}`,
        linkKey: "apk",
        fallback:
          "The Android build is being signed and will be live here shortly. Try the web app in the meantime.",
        icon: "android",
        badge: "Recommended",
      },
      {
        id: "android-play",
        label: "Get it on Google Play",
        detail: "Automatic updates from Google",
        meta: "Store listing",
        linkKey: "playStore",
        fallback:
          "The Google Play listing is coming soon. The direct APK will be available here first.",
        icon: "play",
      },
    ],
  },
  {
    id: "tv",
    eyebrow: "Big screen",
    title: "Veda for Android TV",
    description:
      "A ten-foot interface built for the d-pad. Your library, your list and your progress — all from the couch.",
    icon: "tv",
    note: "Works on Android TV 9+, Google TV, Fire TV and most Google-certified smart TVs.",
    options: [
      {
        id: "android-tv",
        label: "Download TV build",
        detail: "Remote-friendly layout · TV launcher banner",
        meta: `v${siteConfig.release.version}`,
        linkKey: "apkTv",
        fallback:
          "The Android TV build is being signed and will be live here shortly. The universal APK also includes the TV layout.",
        icon: "tv",
        badge: "TV optimised",
      },
      {
        id: "tv-cast",
        label: "Cast from your phone instead",
        detail: "No install on the TV needed",
        meta: "Open the Cast guide",
        href: "/cast",
        fallback: "",
        icon: "globe",
      },
    ],
  },
  {
    id: "desktop",
    eyebrow: "Windows · macOS · Linux",
    title: "Veda for Desktop",
    description:
      "The full Veda app in a native window with keyboard shortcuts, picture-in-picture and background downloads.",
    icon: "windows",
    note: "Same account-free library as mobile. Pick the build that matches your chip.",
    options: [
      {
        id: "desktop-windows",
        label: "Windows · x64",
        detail: "Installer for Intel / AMD PCs",
        meta: "Windows 10 & 11",
        linkKey: "windows",
        fallback:
          "The Windows x64 build is being finalised and will appear here shortly.",
        icon: "windows",
        badge: "Most PCs",
      },
      {
        id: "desktop-windows-arm",
        label: "Windows · ARM64",
        detail: "Installer for Snapdragon / Copilot+ PCs",
        meta: "Windows 11 ARM",
        linkKey: "windowsArm",
        fallback:
          "The Windows ARM build is being finalised and will appear here shortly.",
        icon: "windows",
      },
      {
        id: "desktop-macos",
        label: "macOS · Universal",
        detail: "Apple silicon & Intel in one app",
        meta: "macOS 13+",
        linkKey: "macos",
        fallback:
          "The macOS build is being notarised and will appear here shortly.",
        icon: "apple",
      },
      {
        id: "desktop-linux",
        label: "Linux · AppImage / .deb / .rpm",
        detail: "x64 package for every major distro",
        meta: "Ubuntu · Debian · Fedora",
        linkKey: "linux",
        fallback:
          "The Linux build is being packaged and will appear here shortly.",
        icon: "linux",
      },
    ],
  },
  {
    id: "web",
    eyebrow: "Nothing to install",
    title: "Veda for Web",
    description:
      "Open Veda in any modern browser. Browse, build your list and start watching in seconds — no download required.",
    icon: "globe",
    note: "Works on Chrome, Edge, Safari and Firefox with mouse, keyboard, touch and cast.",
    options: [
      {
        id: "web-app",
        label: "Open Veda Web App",
        detail: "Live in your browser, right now",
        meta: "Built-in web app",
        linkKey: "webApp",
        fallback: "",
        icon: "globe",
        badge: "Instant",
      },
    ],
  },
];

const optionIndex = new Map<string, DownloadOption>();
for (const group of downloadGroups) {
  for (const option of group.options) optionIndex.set(option.id, option);
}

export function getDownloadOption(id: string): DownloadOption | undefined {
  return optionIndex.get(id);
}

/** Which build to recommend for each detected platform. */
export type DetectedPlatform = "windows" | "macos" | "linux" | "android" | "ios" | "other";

export const recommendedByOs: Record<DetectedPlatform, string> = {
  windows: "desktop-windows",
  macos: "desktop-macos",
  linux: "desktop-linux",
  android: "android-apk",
  ios: "web-app",
  other: "web-app",
};

export const platformFacts = [
  { label: "Latest stable", value: `v${siteConfig.release.version}` },
  { label: "Released", value: siteConfig.release.released },
  { label: "Android", value: `${siteConfig.release.minAndroid} · Android TV` },
  { label: "Price", value: "Free · No ads" },
];

export type DownloadVariant = {
  build: string;
  platform: string;
  format: string;
  linkKey: DownloadLinkKey | null;
  badge?: string;
  fallback?: string;
};

export const allVariants: DownloadVariant[] = [
  {
    build: "Android · Universal APK",
    platform: "Android 8.0+ phones & tablets",
    format: "APK · arm64 + arm32 + x86_64",
    linkKey: "apk",
    badge: "Recommended",
    fallback: "The Android build is being signed and will be live here shortly.",
  },
  {
    build: "Android TV build",
    platform: "Android TV, Google TV, Fire TV",
    format: "APK · arm64 + x86",
    linkKey: "apkTv",
    fallback:
      "The Android TV build is being signed and will be live here shortly. The universal APK also includes the TV layout.",
  },
  {
    build: "Windows x64",
    platform: "Windows 10 & 11 (64-bit)",
    format: "Installer · .exe",
    linkKey: "windows",
    fallback: "The Windows x64 build is being finalised and will appear here shortly.",
  },
  {
    build: "Windows ARM64",
    platform: "Windows 11 on ARM / Snapdragon",
    format: "Installer · .exe",
    linkKey: "windowsArm",
    fallback: "The Windows ARM build is being finalised and will appear here shortly.",
  },
  {
    build: "macOS Universal",
    platform: "macOS 13+ (Apple silicon & Intel)",
    format: "Disk image · .dmg",
    linkKey: "macos",
    fallback: "The macOS build is being notarised and will appear here shortly.",
  },
  {
    build: "Linux x64",
    platform: "Ubuntu 22.04+, Debian 12+, Fedora 39+",
    format: "AppImage · .deb · .rpm",
    linkKey: "linux",
    fallback: "The Linux build is being packaged and will appear here shortly.",
  },
  {
    build: "Web app",
    platform: "Chrome, Edge, Safari, Firefox",
    format: "Runs in your browser",
    linkKey: "webApp",
    badge: "No install",
  },
  {
    build: "iPhone & iPad",
    platform: "iOS 17 or newer",
    format: "No iOS build has shipped yet",
    linkKey: null,
  },
];

export type InstallGuide = {
  id: string;
  title: string;
  icon: PlatformIconKey;
  steps: { title: string; text: string }[];
  tip?: string;
  code?: { label: string; lines: string[] };
};

export const installGuides: InstallGuide[] = [
  {
    id: "install-android",
    title: "Android & Android TV",
    icon: "android",
    steps: [
      {
        title: "Download the universal APK",
        text: "Tap Download APK above. When Chrome asks, allow installs from this source for your browser — a one-time confirmation.",
      },
      {
        title: "Open the file and install",
        text: "Tap Download complete → Install. Play Protect may ask you to confirm because the build came from this website rather than the Play Store.",
      },
      {
        title: "Sign in or stay local",
        text: "Veda works without an account. Pick your languages, add a folder or a source, and your library starts filling in.",
      },
      {
        title: "On a TV, open Veda from the apps row",
        text: "The TV build adds a launcher banner automatically. Pair a remote or use the Veda Cast receiver in a TV browser.",
      },
    ],
    tip: "Updating later? New stable APKs install over the old one and keep your library, list and progress.",
  },
  {
    id: "install-windows",
    title: "Windows",
    icon: "windows",
    steps: [
      {
        title: "Pick your chip",
        text: "Choose x64 for Intel or AMD PCs, or ARM64 for Snapdragon / Copilot+ devices. Not sure? Settings → System → About shows your system type.",
      },
      {
        title: "Run the installer",
        text: "If SmartScreen appears, select More info → Run anyway. The build is signed; new releases can take a few days to gather reputation.",
      },
      {
        title: "Let Veda find your library",
        text: "Add folders from Library → Import folder. Local playback never uploads a file anywhere.",
      },
      {
        title: "Keep it handy",
        text: "Pin Veda to Start or the taskbar. Keyboard shortcuts and picture-in-picture are on from day one.",
      },
    ],
    tip: "Desktop builds add background downloads and direct local-folder playback that browsers cannot offer.",
  },
  {
    id: "install-macos",
    title: "macOS",
    icon: "apple",
    steps: [
      {
        title: "Download the universal disk image",
        text: "The same .dmg runs natively on Apple silicon and Intel Macs.",
      },
      {
        title: "Drag Veda into Applications",
        text: "Open the disk image and drag Veda to the Applications folder when the window appears.",
      },
      {
        title: "Open it from Applications",
        text: "If Gatekeeper asks for confirmation on first launch, right-click Veda → Open and confirm once.",
      },
      {
        title: "Add sources and start watching",
        text: "Local folders, SMB, WebDAV and trusted plugins all live under Settings → Sources.",
      },
    ],
    tip: "Enable picture-in-picture from the player menu to keep a film running while you work in another window.",
  },
  {
    id: "install-linux",
    title: "Linux",
    icon: "linux",
    steps: [
      {
        title: "Download the package you prefer",
        text: "Use the AppImage for any distro, or pick .deb on Ubuntu / Debian and .rpm on Fedora.",
      },
      {
        title: "Make the AppImage executable",
        text: "Right-click the AppImage → Properties → Permissions → Allow executing file as a program, or run the command below.",
      },
      {
        title: "Run Veda",
        text: "Double-click the AppImage, or launch Veda from your applications menu after installing the .deb or .rpm.",
      },
    ],
    code: {
      label: "Terminal",
      lines: [
        `chmod +x Veda-${siteConfig.release.version}-x86_64.AppImage`,
        `./Veda-${siteConfig.release.version}-x86_64.AppImage`,
      ],
    },
    tip: "On Wayland, Veda uses XWayland by default for the smoothest playback and screen-casting picker.",
  },
];

export const requirements = [
  {
    platform: "Android",
    detail: "Android 8.0 or newer · 2 GB RAM · 120 MB free space · arm64 or arm32",
  },
  {
    platform: "Android TV",
    detail: "Android TV 9+, Google TV or Fire TV · remote with d-pad · ethernet or 5 GHz Wi-Fi recommended",
  },
  {
    platform: "Windows",
    detail: "Windows 10 or 11 (64-bit) · x64 or ARM64 · WebView2 runtime (pre-installed on Windows 11)",
  },
  {
    platform: "macOS",
    detail: "macOS 13 Ventura or newer · Apple silicon or Intel · 120 MB free space",
  },
  {
    platform: "Linux",
    detail: "x64 distro with glibc 2.35+ (Ubuntu 22.04+, Debian 12+, Fedora 39+) · FUSE for AppImage",
  },
  {
    platform: "Web",
    detail: "Current Chrome, Edge, Safari or Firefox · any modern phone, tablet, laptop or desktop",
  },
];

export const downloadFaqs = [
  {
    question: "Is Veda really free?",
    answer:
      "Yes. Every feature — casting, downloads, subtitles, plugins and the web app — is included in the same free app. There are no ads, no subscriptions and no premium tier waiting to appear later.",
  },
  {
    question: "Which file should I download?",
    answer:
      "On Android phones and tablets, grab the universal APK. On a TV, use the Android TV build (the universal APK also includes the TV layout). On desktop, choose the build that matches your operating system and chip — the recommended card at the top of this page detects it for you.",
  },
  {
    question: "Why is my platform not available yet?",
    answer:
      "Windows, macOS, Linux, Android and the web app all share the same release train. An iPhone/iPad build has not shipped yet, and the Android TV and desktop builds are signed and published as they finish verification — buttons that are not live yet stay honest and tell you when they are close.",
  },
  {
    question: "Can I update without losing my library?",
    answer:
      "Yes. Installing a newer version over an older one keeps your sources, My List, watch progress and preferences. Before trying a Beta build, export a backup from Settings → Data management so you can return to Stable safely.",
  },
  {
    question: "Is there an iPhone or iPad app?",
    answer:
      "Not yet. Veda does not currently ship an iOS build. You can still use the Veda Web App in Safari on iPhone and iPad, and cast to supported TVs.",
  },
  {
    question: "Do I need an account to use Veda?",
    answer:
      "No. Veda is local-first and works completely without an account. Your library, watchlist and history live on your device unless you choose to sync them.",
  },
] as const;

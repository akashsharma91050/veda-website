/**
 * Central place for everything editable about Veda.
 * Add real URLs through `.env.local` (or Vercel env vars) and every button
 * across the site wakes up automatically.
 */

import { LATEST_RELEASE } from "./release";

const cleanUrl = (value: string | undefined) => (value ?? "").trim().replace(/\/+$/, "");
const cleanText = (value: string | undefined) => (value ?? "").trim();

/** Live project links used when the matching env var is unset or empty. */
const DEFAULT_GITHUB_URL = "https://github.com/vexo-org/Astra-app";
const DEFAULT_COMMUNITY_URL = "https://discord.com/invite/CCfespQrD";
const DEFAULT_SUPPORT_URL = "https://buymeacoffee.com/akashsharma123";
/** Route that resolves the latest GitHub release APK and starts its download. */
export const APK_DOWNLOAD_PATH = "/api/download/apk";

export const siteConfig = {
  name: "Veda",
  wordmark: "veda",
  tagline: "Every story. Every screen.",
  description:
    "Veda is a premium, private and beautifully fast streaming app for movies, series, live TV and your own library — on Android, Android TV, web and desktop.",
  shortDescription:
    "Movies, series, live TV and your own library — beautifully unified in one private, lightning-fast streaming app.",
  release: {
    version: LATEST_RELEASE.version,
    label: "Stable build",
    released: LATEST_RELEASE.releasedLabel,
    size: LATEST_RELEASE.sizeLabel,
    channel: "Universal build · Android 8.0+ · Android TV",
    minAndroid: "Android 8.0+",
  },
  desktopRelease: {
    version: LATEST_RELEASE.version,
    label: "Stable build",
    released: LATEST_RELEASE.releasedLabel,
    note: "Choose the build for your device.",
  },
  links: {
    /** Full external web app. When empty, the built-in /web-app page is the home of the web app. */
    webApp: cleanUrl(process.env.NEXT_PUBLIC_VEDA_WEB_URL),
    // When no direct APK URL is configured, buttons hit the built-in route
    // that redirects straight to the latest .apk on GitHub Releases.
    apk: cleanUrl(process.env.NEXT_PUBLIC_VEDA_APK_URL) || APK_DOWNLOAD_PATH,
    apkTv: cleanUrl(process.env.NEXT_PUBLIC_VEDA_APK_TV_URL),
    playStore: cleanUrl(process.env.NEXT_PUBLIC_VEDA_PLAY_STORE_URL),
    windows: cleanUrl(process.env.NEXT_PUBLIC_VEDA_WINDOWS_URL),
    windowsArm: cleanUrl(process.env.NEXT_PUBLIC_VEDA_WINDOWS_ARM_URL),
    macos: cleanUrl(process.env.NEXT_PUBLIC_VEDA_MACOS_URL),
    linux: cleanUrl(process.env.NEXT_PUBLIC_VEDA_LINUX_URL),
    github:
      cleanUrl(process.env.NEXT_PUBLIC_VEDA_GITHUB_URL) || DEFAULT_GITHUB_URL,
    community:
      cleanUrl(process.env.NEXT_PUBLIC_VEDA_COMMUNITY_URL) ||
      DEFAULT_COMMUNITY_URL,
    donate: cleanUrl(process.env.NEXT_PUBLIC_VEDA_DONATE_URL),
    coffee:
      cleanUrl(process.env.NEXT_PUBLIC_VEDA_SUPPORT_URL) || DEFAULT_SUPPORT_URL,
    email: cleanText(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  },
} as const;

/**
 * Primary site navigation. Every destination is a real, dedicated page —
 * tap any item and a new page opens, never a single-page scroll.
 */
export const primaryNav = [
  {
    href: "/",
    label: "Home",
    summary: "The whole story on one screen",
  },
  {
    href: "/features",
    label: "Features",
    summary: "Streaming, privacy, casting, plugins & more",
  },
  {
    href: "/cast",
    label: "Cast",
    summary: "Send any title to your TV in a tap",
  },
  {
    href: "/download",
    label: "Download",
    summary: "Android, TV, desktop & every build",
  },
  {
    href: "/guide",
    label: "Guide",
    summary: "Setup, sources, casting & fixes",
  },
  {
    href: "/changelog",
    label: "Changelog",
    summary: "Every release and what changed",
  },
  {
    href: "/community",
    label: "Community",
    summary: "Contributors, support & ways to help",
  },
] as const;

/** Secondary links shown in the mobile drawer. */
export const secondaryNav = [
  { href: "/web-app", label: "Web App", summary: "Try Veda instantly in your browser" },
  { href: "/donate", label: "Donate", summary: "Keep Veda free and independent" },
  { href: "/guide/troubleshooting", label: "Troubleshooting", summary: "Quick fixes for common snags" },
  { href: "/cast/receiver", label: "TV Receiver", summary: "Turn any TV browser into a Veda screen" },
] as const;

/** The href for the built-in web app page. */
export const WEB_APP_HREF = "/web-app";

/** The href for the support page. */
export const DONATE_HREF = "/donate";

/**
 * Resolves the public site origin for metadata routes.
 * Falls back to Vercel's system env vars, then localhost for local builds.
 */
export function getSiteUrl(): string {
  const explicit = cleanUrl(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return explicit;

  const vercelHost = (
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL ??
    ""
  )
    .trim()
    .replace(/^https?:\/\//, "")
    .replace(/\/+$/, "");

  if (vercelHost) return `https://${vercelHost}`;

  return "http://localhost:3000";
}

/** True when a real public origin is available (not the localhost fallback). */
export function hasPublicSiteUrl(): boolean {
  return Boolean(
    cleanUrl(process.env.NEXT_PUBLIC_SITE_URL) ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL),
  );
}

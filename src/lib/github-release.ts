/**
 * Resolves the newest Android APK published on GitHub Releases.
 *
 * Mirrors the behaviour of the Vega website: the "Download APK" button always
 * grabs the latest build straight from GitHub instead of relying on a manual
 * link that has to be updated with every release.
 *
 * Server-only — imported by the /api/download/apk route handler.
 */

import { GITHUB_REPO, LATEST_RELEASE } from "@/config/release";

const GITHUB_API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;

/** How long a resolved release is kept in memory before asking GitHub again. */
const CACHE_TTL_MS = 15 * 60 * 1000;
/** How long a failed lookup is remembered so we do not hammer the API. */
const FAILURE_TTL_MS = 60 * 1000;

export type LatestApk = {
  /** Release tag, e.g. "v5.6.1". */
  tag: string;
  /** Release tag without the leading "v", e.g. "5.6.1". */
  version: string;
  /** APK file name in the release, e.g. "Astra-5.6.1.apk". */
  assetName: string;
  /** Size of the APK in bytes (0 when unknown). */
  sizeBytes: number;
  /** ISO timestamp when the release was published. */
  publishedAt: string;
  /** Direct browser download URL for the APK asset. */
  downloadUrl: string;
  /** GitHub release page for humans. */
  releaseUrl: string;
  /** Where the data came from. */
  source: "github" | "fallback";
};

/** Last known good release, used when the GitHub API is unreachable or rate-limited. */
const FALLBACK_RELEASE: LatestApk = {
  tag: LATEST_RELEASE.tag,
  version: LATEST_RELEASE.version,
  assetName: LATEST_RELEASE.assetName,
  sizeBytes: LATEST_RELEASE.sizeBytes,
  publishedAt: LATEST_RELEASE.publishedAt,
  downloadUrl: LATEST_RELEASE.downloadUrl,
  releaseUrl: LATEST_RELEASE.releaseUrl,
  source: "fallback",
};

type GithubAsset = {
  name?: string;
  browser_download_url?: string;
  size?: number;
};

type ApkAsset = GithubAsset & { name: string; browser_download_url: string };

type GithubRelease = {
  tag_name?: string;
  html_url?: string;
  published_at?: string;
  assets?: GithubAsset[];
};

/**
 * Picks the best APK from a release. Prefers a universal build when a release
 * ships several APKs (universal, per-ABI, TV, …), otherwise the first APK.
 */
function pickApkAsset(assets: GithubAsset[] | undefined): ApkAsset | undefined {
  const apks = (assets ?? []).filter((asset): asset is ApkAsset =>
    Boolean(asset.name && asset.browser_download_url && /\.apk$/i.test(asset.name)),
  );
  if (apks.length === 0) return undefined;

  return (
    apks.find((asset) => /universal/i.test(asset.name)) ??
    apks.find((asset) => !/(tv|arm64|arm32|armeabi|x86)/i.test(asset.name)) ??
    apks[0]
  );
}

let cached: { fetchedAt: number; apk: LatestApk } | null = null;

/**
 * Returns the latest APK published on GitHub Releases.
 * Never throws: falls back to the last known good release if GitHub fails.
 */
export async function getLatestApk(): Promise<LatestApk> {
  if (cached) {
    const age = Date.now() - cached.fetchedAt;
    const ttl = cached.apk.source === "github" ? CACHE_TTL_MS : FAILURE_TTL_MS;
    if (age < ttl) return cached.apk;
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "veda-site",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // Optional server-side token; raises the unauthenticated 60 req/hour limit.
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(GITHUB_API_URL, { headers, cache: "no-store" });
    if (!res.ok) throw new Error(`GitHub responded ${res.status}`);

    const data = (await res.json()) as GithubRelease;
    const asset = pickApkAsset(data.assets);
    if (!data.tag_name || !asset?.browser_download_url) {
      throw new Error("Latest release has no APK asset");
    }

    const tag = data.tag_name;
    const apk: LatestApk = {
      tag,
      version: tag.replace(/^v/i, ""),
      assetName: asset.name,
      sizeBytes: asset.size ?? 0,
      publishedAt: data.published_at ?? "",
      downloadUrl: asset.browser_download_url,
      releaseUrl: data.html_url ?? LATEST_RELEASE.releaseUrl,
      source: "github",
    };
    cached = { fetchedAt: Date.now(), apk };
    return apk;
  } catch {
    const apk: LatestApk = { ...FALLBACK_RELEASE };
    cached = { fetchedAt: Date.now(), apk };
    return apk;
  }
}

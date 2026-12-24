/**
 * Canonical facts about the latest published Veda release on GitHub.
 *
 * One source of truth for the version, size and release date shown across the
 * site, and for the pinned fallback used by /api/download/apk when GitHub is
 * unreachable or rate-limited. The download route itself always resolves the
 * newest release automatically — update this file (and `src/data/releases.ts`
 * for the changelog) when a new GitHub release is published so the static
 * labels stay in sync with the APK people download.
 */

export const GITHUB_REPO = "vexo-org/Astra-app";
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;

const RELEASE_VERSION = "5.6.1";
const RELEASE_TAG = `v${RELEASE_VERSION}`;
const RELEASE_ASSET = `Astra-${RELEASE_VERSION}.apk`;
const RELEASE_PUBLISHED_AT = "2026-12-10T13:56:04Z";
/** Exact byte size of Astra-5.6.1.apk on GitHub Releases. */
const RELEASE_SIZE_BYTES = 59_637_068;

/** Formats an ISO timestamp as e.g. "December 10, 2026" in UTC. */
export function formatReleaseDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}

export const LATEST_RELEASE = {
  tag: RELEASE_TAG,
  version: RELEASE_VERSION,
  publishedAt: RELEASE_PUBLISHED_AT,
  assetName: RELEASE_ASSET,
  sizeBytes: RELEASE_SIZE_BYTES,
  /** MiB label, matching what Android shows for the downloaded APK. */
  sizeLabel: `${(RELEASE_SIZE_BYTES / (1024 * 1024)).toFixed(1)} MB`,
  releasedLabel: formatReleaseDate(RELEASE_PUBLISHED_AT),
  downloadUrl: `${GITHUB_RELEASES_URL}/download/${RELEASE_TAG}/${RELEASE_ASSET}`,
  releaseUrl: `${GITHUB_RELEASES_URL}/tag/${RELEASE_TAG}`,
} as const;

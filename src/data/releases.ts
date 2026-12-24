import { GITHUB_RELEASES_URL, LATEST_RELEASE } from "@/config/release";

export type ReleaseChannel = "stable" | "beta";

export type ReleaseSection = {
  label: "Highlights" | "Added" | "Improved" | "Fixed" | "Known issues";
  items: string[];
};

export type Release = {
  version: string;
  date: string;
  /** Machine-readable date for sorting and <time dateTime>. */
  isoDate: string;
  channel: ReleaseChannel;
  title: string;
  summary: string;
  sections: ReleaseSection[];
  /** GitHub release page for this tag. */
  url: string;
};

/**
 * What's Changed notes as published on GitHub for v5.6.1, v5.6.0 and v5.5.2
 * (all three GitHub releases carry the same body). Grouped by kind so the
 * changelog reads cleanly instead of showing a raw "feat:" / "fix:" list.
 */
const githubNotesSections: ReleaseSection[] = [
  {
    label: "Added",
    items: [
      "GitHub-signed OTA updates.",
      "Battery optimization shortcut and cache-first content loading.",
      "A slider for the percentage that marks an episode watched.",
      "Import provider bundles from a local JSON file.",
      "Hide NSFW from Continue Watching toggle in Settings.",
    ],
  },
  {
    label: "Improved",
    items: [
      "The Info page keeps Search visible when fewer than three actions are shown.",
    ],
  },
  {
    label: "Fixed",
    items: [
      "Dolby Vision streams play on the software decoder.",
      "Episode ordering for watched state and Up Next.",
      "Android uses the default ProGuard profile so native UI props survive R8.",
    ],
  },
];

/**
 * Veda release history mirrored from GitHub Releases on vexo-org/Astra-app.
 * Keep the top entry in sync with `LATEST_RELEASE` in `src/config/release.ts`;
 * the newest stable entry powers the changelog hero and version labels.
 */
export const releases: Release[] = [
  {
    version: LATEST_RELEASE.version,
    date: LATEST_RELEASE.releasedLabel,
    isoDate: LATEST_RELEASE.publishedAt.slice(0, 10),
    channel: "stable",
    title: "GitHub-signed OTA updates, playback controls and R8 fixes",
    summary:
      "Veda 5.6.1 adds GitHub-signed OTA updates, a watched-percentage slider, local provider bundles, more Continue Watching controls and Dolby Vision fixes on the software decoder.",
    sections: githubNotesSections,
    url: LATEST_RELEASE.releaseUrl,
  },
  {
    version: "5.6.0",
    date: "December 7, 2026",
    isoDate: "2026-12-07",
    channel: "stable",
    title: "Veda 5.6.0 stable",
    summary:
      "Stable release with GitHub-signed OTA updates, the watched-percentage slider, local provider bundle imports and playback fixes.",
    sections: githubNotesSections,
    url: `${GITHUB_RELEASES_URL}/tag/v5.6.0`,
  },
  {
    version: "5.5.2",
    date: "December 2, 2026",
    isoDate: "2026-12-02",
    channel: "stable",
    title: "Veda 5.5.2 stable",
    summary:
      "Stable release with GitHub-signed OTA updates, the watched-percentage slider, local provider bundle imports and playback fixes.",
    sections: githubNotesSections,
    url: `${GITHUB_RELEASES_URL}/tag/v5.5.2`,
  },
];

export const currentRelease =
  releases.find((release) => release.channel === "stable") ?? releases[0];
export const latestBeta = releases.find((release) => release.channel === "beta");
export const releaseCount = releases.length;

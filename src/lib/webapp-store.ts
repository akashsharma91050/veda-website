"use client";

import { useSyncExternalStore } from "react";
import { catalogTitles, type CatalogTitle } from "@/data/content";

/* -------------------------------------------------------------------------- */
/*  Storage keys                                                               */
/* -------------------------------------------------------------------------- */

/** Shared with the home-page Showcase so "My List" is the same everywhere. */
const WATCHLIST_KEY = "veda:preview-watchlist";
const PROGRESS_KEY = "veda:webapp-progress";
const DOWNLOADS_KEY = "veda:webapp-downloads";
const SETTINGS_KEY = "veda:webapp-settings";

/* -------------------------------------------------------------------------- */
/*  Tiny localStorage-backed external store                                    */
/* -------------------------------------------------------------------------- */

export type StoredStore<T> = {
  key: string;
  get: () => T;
  set: (updater: T | ((previous: T) => T)) => void;
  subscribe: (onChange: () => void) => () => void;
  fallback: T;
};

function createStoredStore<T>(
  key: string,
  fallback: T,
  sanitize: (value: unknown) => T | null,
): StoredStore<T> {
  let snapshot: T = fallback;
  let rawCache: string | null | undefined = undefined;
  const listeners = new Set<() => void>();

  const read = (): T => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === rawCache) return snapshot;
      rawCache = raw;
      if (raw === null) {
        snapshot = fallback;
        return snapshot;
      }
      snapshot = sanitize(JSON.parse(raw)) ?? fallback;
    } catch {
      /* localStorage can be unavailable in private mode — keep what is in memory */
    }
    return snapshot;
  };

  const set = (updater: T | ((previous: T) => T)) => {
    const previous = read();
    const next =
      typeof updater === "function"
        ? (updater as (value: T) => T)(previous)
        : updater;
    snapshot = next;
    try {
      rawCache = JSON.stringify(next);
      window.localStorage.setItem(key, rawCache);
    } catch {
      /* storage failures never block the in-memory store */
    }
    for (const listener of listeners) listener();
  };

  const subscribe = (onChange: () => void) => {
    listeners.add(onChange);
    const onStorage = (event: StorageEvent) => {
      if (event.key !== key) return;
      rawCache = undefined;
      onChange();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(onChange);
      window.removeEventListener("storage", onStorage);
    };
  };

  return { key, get: read, set, subscribe, fallback };
}

function useStoreValue<T>(store: StoredStore<T>) {
  const value = useSyncExternalStore(store.subscribe, store.get, () => store.fallback);
  return [value, store.set] as const;
}

/* -------------------------------------------------------------------------- */
/*  Watchlist (shared with the Showcase on the home page)                      */
/* -------------------------------------------------------------------------- */

const EMPTY_WATCHLIST: string[] = [];

const watchlistStore = createStoredStore<string[]>(WATCHLIST_KEY, EMPTY_WATCHLIST, (value) => {
  if (!Array.isArray(value)) return null;
  const ids = Array.from(new Set(value.filter((id): id is string => typeof id === "string")));
  return ids.length === 0 ? EMPTY_WATCHLIST : ids;
});

export function useWatchlist() {
  return useStoreValue(watchlistStore);
}
export { watchlistStore };

/* -------------------------------------------------------------------------- */
/*  Watch progress                                                             */
/* -------------------------------------------------------------------------- */

export type ProgressEntry = {
  seconds: number;
  updatedAt: number;
  completed: boolean;
};

export type ProgressMap = Record<string, ProgressEntry>;

const EMPTY_PROGRESS: ProgressMap = {};

const progressStore = createStoredStore<ProgressMap>(PROGRESS_KEY, EMPTY_PROGRESS, (value) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const result: ProgressMap = {};
  for (const [id, entry] of Object.entries(value as Record<string, unknown>)) {
    if (!entry || typeof entry !== "object") continue;
    const raw = entry as Record<string, unknown>;
    const seconds =
      typeof raw.seconds === "number" && Number.isFinite(raw.seconds)
        ? Math.max(0, raw.seconds)
        : 0;
    result[id] = {
      seconds,
      updatedAt: typeof raw.updatedAt === "number" ? raw.updatedAt : 0,
      completed: raw.completed === true,
    };
  }
  return result;
});

export function useProgress() {
  return useStoreValue(progressStore);
}
export { progressStore };

/** Save a playback position (or mark a title finished). */
export function saveProgress(titleId: string, seconds: number, completed = false) {
  progressStore.set((previous) => ({
    ...previous,
    [titleId]: {
      seconds: Math.max(0, Math.round(seconds)),
      updatedAt: Date.now(),
      completed,
    },
  }));
}

/* -------------------------------------------------------------------------- */
/*  Downloads                                                                  */
/* -------------------------------------------------------------------------- */

export type DownloadQuality = "original" | "high" | "saver";
export type DownloadStatus = "queued" | "downloading" | "paused" | "done";

export type DownloadRecord = {
  id: string;
  titleId: string;
  quality: DownloadQuality;
  status: DownloadStatus;
  /** 0–100 */
  progress: number;
  sizeMb: number;
  addedAt: number;
};

export const downloadQualityMeta: Record<
  DownloadQuality,
  { label: string; detail: string; badge: string }
> = {
  original: { label: "Original", detail: "Up to 4K HDR", badge: "Best picture" },
  high: { label: "High", detail: "Up to 1080p", badge: "Balanced" },
  saver: { label: "Saver", detail: "Up to 720p", badge: "Smallest" },
};

const EMPTY_DOWNLOADS: DownloadRecord[] = [];
const DOWNLOAD_QUALITIES: DownloadQuality[] = ["original", "high", "saver"];
const DOWNLOAD_STATUSES: DownloadStatus[] = ["queued", "downloading", "paused", "done"];

const downloadsStore = createStoredStore<DownloadRecord[]>(
  DOWNLOADS_KEY,
  EMPTY_DOWNLOADS,
  (value) => {
    if (!Array.isArray(value)) return null;
    const records: DownloadRecord[] = [];
    for (const entry of value) {
      if (!entry || typeof entry !== "object") continue;
      const raw = entry as Record<string, unknown>;
      if (
        typeof raw.id !== "string" ||
        typeof raw.titleId !== "string" ||
        !DOWNLOAD_QUALITIES.includes(raw.quality as DownloadQuality) ||
        !DOWNLOAD_STATUSES.includes(raw.status as DownloadStatus)
      ) {
        continue;
      }
      const progress =
        typeof raw.progress === "number" && Number.isFinite(raw.progress)
          ? Math.min(100, Math.max(0, raw.progress))
          : 0;
      records.push({
        id: raw.id,
        titleId: raw.titleId,
        quality: raw.quality as DownloadQuality,
        status: raw.status as DownloadStatus,
        progress,
        sizeMb:
          typeof raw.sizeMb === "number" && Number.isFinite(raw.sizeMb) && raw.sizeMb > 0
            ? raw.sizeMb
            : 0,
        addedAt: typeof raw.addedAt === "number" ? raw.addedAt : 0,
      });
    }
    return records.length === 0 ? EMPTY_DOWNLOADS : records;
  },
);

export function useDownloads() {
  return useStoreValue(downloadsStore);
}
export { downloadsStore };

export function estimateDownloadMb(durationSeconds: number, quality: DownloadQuality): number {
  const mbPerSecond = quality === "original" ? 0.4 : quality === "high" ? 0.18 : 0.075;
  return Math.max(40, Math.round(durationSeconds * mbPerSecond));
}

/* -------------------------------------------------------------------------- */
/*  Settings                                                                   */
/* -------------------------------------------------------------------------- */

export type PlaybackQuality = "auto" | "original" | "high" | "saver";
export type SubtitleLanguage = "english" | "hindi" | "off";

export type WebAppSettings = {
  quality: PlaybackQuality;
  subtitles: SubtitleLanguage;
  autoplay: boolean;
  dataSaver: boolean;
};

export const DEFAULT_SETTINGS: WebAppSettings = {
  quality: "auto",
  subtitles: "english",
  autoplay: true,
  dataSaver: false,
};

const SETTINGS_QUALITIES: PlaybackQuality[] = ["auto", "original", "high", "saver"];
const SETTINGS_SUBTITLES: SubtitleLanguage[] = ["english", "hindi", "off"];

const settingsStore = createStoredStore<WebAppSettings>(
  SETTINGS_KEY,
  DEFAULT_SETTINGS,
  (value) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return null;
    const raw = value as Record<string, unknown>;
    return {
      quality: SETTINGS_QUALITIES.includes(raw.quality as PlaybackQuality)
        ? (raw.quality as PlaybackQuality)
        : DEFAULT_SETTINGS.quality,
      subtitles: SETTINGS_SUBTITLES.includes(raw.subtitles as SubtitleLanguage)
        ? (raw.subtitles as SubtitleLanguage)
        : DEFAULT_SETTINGS.subtitles,
      autoplay: typeof raw.autoplay === "boolean" ? raw.autoplay : DEFAULT_SETTINGS.autoplay,
      dataSaver: typeof raw.dataSaver === "boolean" ? raw.dataSaver : DEFAULT_SETTINGS.dataSaver,
    };
  },
);

export function useSettings() {
  return useStoreValue(settingsStore);
}
export { settingsStore };

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                    */
/* -------------------------------------------------------------------------- */

export function formatSize(mb: number): string {
  if (mb >= 1000) return `${(mb / 1000).toFixed(1)} GB`;
  return `${Math.round(mb)} MB`;
}

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function getTitleById(id: string): CatalogTitle | undefined {
  return catalogTitles.find((title) => title.id === id);
}

/** Restore everything on the web app to its pristine state. */
export function resetWebAppData() {
  watchlistStore.set(EMPTY_WATCHLIST);
  progressStore.set(EMPTY_PROGRESS);
  downloadsStore.set(EMPTY_DOWNLOADS);
  settingsStore.set(DEFAULT_SETTINGS);
}

export function clearWebAppHistory() {
  progressStore.set(EMPTY_PROGRESS);
}

export function clearWebAppDownloads() {
  downloadsStore.set(EMPTY_DOWNLOADS);
}

export function resetWebAppSettings() {
  settingsStore.set(DEFAULT_SETTINGS);
}

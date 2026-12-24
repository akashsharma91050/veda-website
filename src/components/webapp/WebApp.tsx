"use client";

import {
  ArrowLeft,
  AudioLines,
  Captions,
  Check,
  Clock,
  Download,
  Heart,
  Home,
  Info,
  Pause,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { PosterBackdrop, PosterCover } from "@/components/art/PosterArt";
import { VedaMark } from "@/components/art/VedaMark";
import { useToast } from "@/components/layout/Toast";
import {
  catalogFilters,
  catalogTitles,
  type CatalogTitle,
} from "@/data/content";
import {
  clearWebAppDownloads,
  clearWebAppHistory,
  downloadQualityMeta,
  downloadsStore,
  estimateDownloadMb,
  formatClock,
  formatSize,
  getTitleById,
  resetWebAppData,
  saveProgress,
  useDownloads,
  useProgress,
  useSettings,
  useWatchlist,
  type DownloadQuality,
  type DownloadRecord,
  type PlaybackQuality,
  type ProgressEntry,
  type SubtitleLanguage,
} from "@/lib/webapp-store";

/* -------------------------------------------------------------------------- */
/*  Constants                                                                  */
/* -------------------------------------------------------------------------- */

type ViewId = "home" | "search" | "mylist" | "downloads" | "settings";

const NAV_ITEMS: { id: ViewId; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "search", label: "Search", icon: Search },
  { id: "mylist", label: "My List", icon: Heart },
  { id: "downloads", label: "Downloads", icon: Download },
  { id: "settings", label: "Settings", icon: Settings },
];

const AUDIO_TRACKS = ["English · 5.1", "Hindi · 5.1", "Original · Stereo"] as const;

const CAPTION_LINES = [
  "The city remembers everything.",
  "Even the rain keeps a record of who stood here.",
  "You came back.",
  "I never really left.",
  "Then help me find the evening that shouldn't exist.",
  "Every light in Mumbai is watching.",
  "Stay close — the next frame matters.",
  "Some stories only begin when the lights go down.",
];

const QUALITY_LABELS: Record<PlaybackQuality, string> = {
  auto: "Auto · 4K HDR",
  original: "Original · 4K HDR",
  high: "High · 1080p",
  saver: "Saver · 720p",
};

const QUALITY_OPTIONS: { value: PlaybackQuality; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "original", label: "Original" },
  { value: "high", label: "High" },
  { value: "saver", label: "Saver" },
];

const SUBTITLE_OPTIONS: { value: SubtitleLanguage; label: string }[] = [
  { value: "english", label: "English" },
  { value: "hindi", label: "Hindi" },
  { value: "off", label: "Off" },
];

const DOWNLOAD_QUALITIES: DownloadQuality[] = ["original", "high", "saver"];

/* -------------------------------------------------------------------------- */
/*  Small shared pieces                                                        */
/* -------------------------------------------------------------------------- */

function MetaRow({ item }: { item: CatalogTitle }) {
  return (
    <div className="wa-meta">
      <span className="wa-meta-rating">
        <Star size={13} fill="currentColor" aria-hidden="true" />
        {item.rating}
      </span>
      <span>{item.year}</span>
      <i aria-hidden="true" />
      <span>{item.duration}</span>
      <i aria-hidden="true" />
      <span>{item.maturity}</span>
      <i aria-hidden="true" />
      <span>{item.quality}</span>
    </div>
  );
}

function downloadStatusLabel(record: DownloadRecord): string {
  if (record.status === "done") return "Downloaded";
  if (record.status === "paused") return "Paused";
  if (record.status === "queued") return "Queued";
  return `Downloading ${Math.round(record.progress)}%`;
}

function makeDownloadRecord(
  item: CatalogTitle,
  quality: DownloadQuality,
): DownloadRecord {
  return {
    id: `${item.id}-${Date.now().toString(36)}`,
    titleId: item.id,
    quality,
    status: "downloading",
    progress: 0,
    sizeMb: estimateDownloadMb(item.durationSeconds, quality),
    addedAt: Date.now(),
  };
}

/* -------------------------------------------------------------------------- */
/*  Title card                                                                 */
/* -------------------------------------------------------------------------- */

function TitleCard({
  item,
  onOpen,
  onResume,
  meta,
}: {
  item: CatalogTitle;
  onOpen?: () => void;
  onResume?: () => void;
  meta?: ReactNode;
}) {
  const action = onResume ?? onOpen;
  const label = onResume
    ? `Resume ${item.title}`
    : `${item.title} — ${item.genre}, ${item.year}. Open details.`;

  return (
    <div className="wa-card">
      <PosterCover item={item} />
      <span className="wa-card-hover" aria-hidden="true">
        <Play size={20} fill="currentColor" />
      </span>
      {action ? (
        <button
          type="button"
          className="wa-card-hit"
          onClick={action}
          aria-label={label}
        />
      ) : null}
      {meta}
    </div>
  );
}

function Rail({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section className="wa-rail" aria-label={title}>
      <div className="wa-rail-head">
        <h3>{title}</h3>
        {note ? <span>{note}</span> : null}
      </div>
      <div className="wa-row">{children}</div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Home                                                                       */
/* -------------------------------------------------------------------------- */

function HomeView({
  onOpenDetail,
  onPlay,
}: {
  onOpenDetail: (item: CatalogTitle) => void;
  onPlay: (item: CatalogTitle, startAt?: number) => void;
}) {
  const { notify } = useToast();
  const [watchlist, setWatchlist] = useWatchlist();
  const [progress] = useProgress();

  const featured = catalogTitles[0];
  const featuredSaved = watchlist.includes(featured.id);
  const featuredEntry = progress[featured.id];
  const featuredResume =
    featuredEntry && !featuredEntry.completed ? featuredEntry.seconds : 0;

  const inProgress = useMemo(
    () =>
      Object.entries(progress)
        .filter(([, entry]) => entry.seconds > 5 && !entry.completed)
        .sort((a, b) => b[1].updatedAt - a[1].updatedAt)
        .slice(0, 6)
        .map(([id, entry]) => ({ item: getTitleById(id), entry }))
        .filter(
          (row): row is { item: CatalogTitle; entry: ProgressEntry } =>
            Boolean(row.item),
        ),
    [progress],
  );

  const originals = catalogTitles.filter(
    (item) => item.badge === "Veda Original",
  );
  const latest = catalogTitles.filter(
    (item) => item.badge !== "Veda Original",
  );

  const toggleFeatured = () => {
    if (featuredSaved) {
      setWatchlist((previous) => previous.filter((id) => id !== featured.id));
      notify(`${featured.title} removed from My List`);
    } else {
      setWatchlist((previous) => [...previous, featured.id]);
      notify(`${featured.title} added to My List`, "success");
    }
  };

  return (
    <div className="wa-view">
      <section className="wa-billboard" aria-labelledby="wa-billboard-title">
        <PosterBackdrop theme={featured.theme} className="wa-billboard-art" />
        <div className="wa-billboard-shade" aria-hidden="true" />
        <div className="wa-billboard-copy">
          <span className="wa-kicker">
            {featured.badge} · {featured.genre}
          </span>
          <h2 id="wa-billboard-title">{featured.title}</h2>
          <MetaRow item={featured} />
          <p>{featured.synopsis}</p>
          <div className="wa-billboard-actions">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => onPlay(featured, featuredResume)}
            >
              <Play size={18} fill="currentColor" aria-hidden="true" />
              {featuredResume > 5
                ? `Resume · ${formatClock(featuredResume)}`
                : "Play now"}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-lg"
              onClick={() => onOpenDetail(featured)}
            >
              <Info size={17} aria-hidden="true" />
              More info
            </button>
            <button
              type="button"
              className="wa-round-btn"
              aria-pressed={featuredSaved}
              aria-label={
                featuredSaved
                  ? `Remove ${featured.title} from My List`
                  : `Add ${featured.title} to My List`
              }
              title={featuredSaved ? "In My List" : "Add to My List"}
              onClick={toggleFeatured}
            >
              {featuredSaved ? (
                <Check size={19} aria-hidden="true" />
              ) : (
                <Plus size={19} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </section>

      <section className="wa-rail" aria-label="Continue watching">
        <div className="wa-rail-head">
          <h3>Continue watching</h3>
          {inProgress.length > 0 ? (
            <span>{inProgress.length} in progress</span>
          ) : null}
        </div>
        {inProgress.length > 0 ? (
          <div className="wa-row">
            {inProgress.map(({ item, entry }) => {
              const percent = Math.min(
                100,
                Math.round((entry.seconds / item.durationSeconds) * 100),
              );
              return (
                <TitleCard
                  key={item.id}
                  item={item}
                  onResume={() => onPlay(item, entry.seconds)}
                  meta={
                    <>
                      <div
                        className="wa-card-bar"
                        role="progressbar"
                        aria-label={`${item.title} watched`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={percent}
                      >
                        <span style={{ width: `${percent}%` }} />
                      </div>
                      <div className="wa-card-note">
                        <span>{formatClock(entry.seconds)} watched</span>
                        <span>{percent}%</span>
                      </div>
                    </>
                  }
                />
              );
            })}
          </div>
        ) : (
          <div className="wa-empty wa-empty--row">
            <span className="wa-empty-icon" aria-hidden="true">
              <Clock size={21} />
            </span>
            <div>
              <h3>Nothing in progress yet</h3>
              <p>
                Press play on any title and Veda remembers exactly where you
                stopped — right here in this browser.
              </p>
            </div>
          </div>
        )}
      </section>

      <Rail title="Trending on Veda" note="8 preview titles">
        {catalogTitles.map((item) => (
          <TitleCard
            key={item.id}
            item={item}
            onOpen={() => onOpenDetail(item)}
          />
        ))}
      </Rail>

      <Rail title="Veda Originals" note="Made for the story first">
        {originals.map((item) => (
          <TitleCard
            key={item.id}
            item={item}
            onOpen={() => onOpenDetail(item)}
          />
        ))}
      </Rail>

      <Rail title="New & noteworthy" note="Fresh picks for tonight">
        {latest.map((item) => (
          <TitleCard
            key={item.id}
            item={item}
            onOpen={() => onOpenDetail(item)}
          />
        ))}
      </Rail>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Search                                                                     */
/* -------------------------------------------------------------------------- */

function SearchView({
  onOpenDetail,
}: {
  onOpenDetail: (item: CatalogTitle) => void;
}) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<(typeof catalogFilters)[number]>("All");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return catalogTitles.filter((item) => {
      if (genre !== "All" && !item.genres.includes(genre)) return false;
      if (!needle) return true;
      const haystack = [
        item.title,
        item.genre,
        item.genres.join(" "),
        item.badge,
        item.creator,
        item.tagline,
        item.synopsis,
        item.quote,
        String(item.year),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [genre, query]);

  return (
    <div className="wa-view">
      <div className="wa-view-head">
        <div>
          <span className="wa-view-eyebrow">Search</span>
          <h2>Find your next story.</h2>
          <p>
            Search the preview catalog by title, genre, creator or mood — then
            press play right here in the browser.
          </p>
        </div>
      </div>

      <div className="wa-toolbar">
        <label className="wa-search">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Search titles</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles, genres, creators…"
            autoComplete="off"
          />
          {query ? (
            <button
              type="button"
              className="wa-search-clear"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <X size={14} aria-hidden="true" />
            </button>
          ) : null}
        </label>

        <div
          className="wa-filters"
          role="group"
          aria-label="Filter titles by genre"
        >
          {catalogFilters.map((filter) => {
            const count =
              filter === "All"
                ? catalogTitles.length
                : catalogTitles.filter((item) => item.genres.includes(filter))
                    .length;
            return (
              <button
                key={filter}
                type="button"
                className="filter-chip"
                data-active={genre === filter}
                aria-pressed={genre === filter}
                onClick={() => setGenre(filter)}
              >
                {filter}
                <span>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="wa-results" role="status">
        Showing <strong>{filtered.length}</strong> of {catalogTitles.length}{" "}
        preview titles
        {genre !== "All" ? ` in ${genre}` : ""}
        {query.trim() ? ` matching “${query.trim()}”` : ""}.
      </p>

      {filtered.length > 0 ? (
        <div className="wa-grid">
          {filtered.map((item) => (
            <TitleCard
              key={item.id}
              item={item}
              onOpen={() => onOpenDetail(item)}
            />
          ))}
        </div>
      ) : (
        <div className="wa-empty">
          <span className="wa-empty-icon" aria-hidden="true">
            <Search size={22} />
          </span>
          <h3>No titles match that search</h3>
          <p>
            Try a shorter word like “Neon”, “Raag”, “sci-fi”, “romance” or
            “thriller” — or clear the filters to see all eight preview titles.
          </p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setQuery("");
              setGenre("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  My List                                                                    */
/* -------------------------------------------------------------------------- */

function MyListView({
  onOpenDetail,
  onBrowse,
}: {
  onOpenDetail: (item: CatalogTitle) => void;
  onBrowse: () => void;
}) {
  const { notify } = useToast();
  const [watchlist, setWatchlist] = useWatchlist();

  const items = watchlist
    .map((id) => getTitleById(id))
    .filter((item): item is CatalogTitle => Boolean(item));

  const remove = (item: CatalogTitle) => {
    setWatchlist((previous) => previous.filter((id) => id !== item.id));
    notify(`${item.title} removed from My List`);
  };

  return (
    <div className="wa-view">
      <div className="wa-view-head">
        <div>
          <span className="wa-view-eyebrow">My List</span>
          <h2>Saved for movie night.</h2>
          <p>
            {items.length > 0
              ? `${items.length} ${items.length === 1 ? "title" : "titles"} waiting for you. Your list syncs with the catalog preview on the home page.`
              : "Tap the + on any title to keep it here. Your list syncs with the catalog preview on the home page."}
          </p>
        </div>
      </div>

      {items.length > 0 ? (
        <>
          <div className="wa-results">
            <strong>{items.length}</strong>{" "}
            {items.length === 1 ? "title" : "titles"} in My List
          </div>
          <div className="wa-grid">
            {items.map((item) => (
              <div className="wa-card" key={item.id}>
                <PosterCover item={item} />
                <span className="wa-card-hover" aria-hidden="true">
                  <Play size={20} fill="currentColor" />
                </span>
                <button
                  type="button"
                  className="wa-card-hit"
                  onClick={() => onOpenDetail(item)}
                  aria-label={`${item.title} — ${item.genre}, ${item.year}. Open details.`}
                />
                <div className="wa-card-note">
                  <span>{item.genre}</span>
                  <button
                    type="button"
                    className="wa-card-remove"
                    onClick={() => remove(item)}
                    aria-label={`Remove ${item.title} from My List`}
                  >
                    <X size={13} aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="wa-empty">
          <span className="wa-empty-icon" aria-hidden="true">
            <Heart size={22} />
          </span>
          <h3>Your list is empty</h3>
          <p>
            Find something that looks like your kind of night in Search, open
            it and tap “Add to My List”. It stays saved in this browser — no
            account needed.
          </p>
          <button type="button" className="btn btn-primary" onClick={onBrowse}>
            <Search size={16} aria-hidden="true" />
            Browse titles
          </button>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Downloads                                                                  */
/* -------------------------------------------------------------------------- */

function DownloadsView({
  onOpenDetail,
}: {
  onOpenDetail: (item: CatalogTitle) => void;
}) {
  const { notify } = useToast();
  const [downloads, setDownloads] = useDownloads();
  const [titleId, setTitleId] = useState(() => {
    const first = catalogTitles.find(
      (item) => !downloads.some((record) => record.titleId === item.id),
    );
    return first?.id ?? "";
  });
  const [quality, setQuality] = useState<DownloadQuality>("high");

  const available = catalogTitles.filter(
    (item) => !downloads.some((record) => record.titleId === item.id),
  );
  const selectedId = available.some((item) => item.id === titleId)
    ? titleId
    : (available[0]?.id ?? "");

  const totalMb = downloads.reduce((sum, record) => sum + record.sizeMb, 0);
  const doneCount = downloads.filter((record) => record.status === "done").length;

  const addDownload = () => {
    const item = getTitleById(selectedId) ?? available[0];
    if (!item) return;
    const record = makeDownloadRecord(item, quality);
    setDownloads((previous) => [record, ...previous]);
    notify(
      `Downloading ${item.title} · ${downloadQualityMeta[quality].label}`,
      "success",
    );
  };

  const togglePause = (record: DownloadRecord) => {
    const nextStatus = record.status === "paused" ? "downloading" : "paused";
    setDownloads((previous) =>
      previous.map((entry) =>
        entry.id === record.id ? { ...entry, status: nextStatus } : entry,
      ),
    );
    const item = getTitleById(record.titleId);
    if (item) {
      notify(
        nextStatus === "paused"
          ? `${item.title} download paused`
          : `Resuming ${item.title}`,
        nextStatus === "paused" ? undefined : "success",
      );
    }
  };

  const removeDownload = (record: DownloadRecord) => {
    setDownloads((previous) => previous.filter((entry) => entry.id !== record.id));
    const item = getTitleById(record.titleId);
    if (item) notify(`${item.title} removed from downloads`);
  };

  const clearAll = () => {
    clearWebAppDownloads();
    notify("All downloads cleared");
  };

  return (
    <div className="wa-view">
      <div className="wa-view-head">
        <div>
          <span className="wa-view-eyebrow">Downloads</span>
          <h2>Take it offline.</h2>
          <p>
            Pick a title and a quality preset. This preview simulates downloads
            in your browser so you can try the queue, pause, resume and remove
            controls.
          </p>
        </div>
      </div>

      <div className="wa-dl-summary">
        <div className="wa-dl-total">
          <strong>{formatSize(totalMb)}</strong>
          <span>
            {downloads.length} {downloads.length === 1 ? "download" : "downloads"}
            {downloads.length > 0 ? ` · ${doneCount} ready offline` : " · nothing queued yet"}
          </span>
        </div>
        {downloads.length > 0 ? (
          <button type="button" className="btn btn-ghost btn-sm" onClick={clearAll}>
            <Trash2 size={14} aria-hidden="true" />
            Clear all
          </button>
        ) : null}
      </div>

      {available.length > 0 ? (
        <div className="wa-dl-add">
          <div className="wa-select-field">
            <label htmlFor="wa-dl-title">Title</label>
            <select
              id="wa-dl-title"
              value={selectedId}
              onChange={(event) => setTitleId(event.target.value)}
            >
              {available.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title} · {item.duration}
                </option>
              ))}
            </select>
          </div>
          <div className="wa-select-field">
            <label htmlFor="wa-dl-quality">Quality</label>
            <select
              id="wa-dl-quality"
              value={quality}
              onChange={(event) =>
                setQuality(event.target.value as DownloadQuality)
              }
            >
              {DOWNLOAD_QUALITIES.map((option) => (
                <option key={option} value={option}>
                  {downloadQualityMeta[option].label} —{" "}
                  {downloadQualityMeta[option].detail}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            className="btn btn-primary wa-dl-add-btn"
            onClick={addDownload}
          >
            <Download size={16} aria-hidden="true" />
            Download
          </button>
        </div>
      ) : (
        <p className="wa-results">
          Every title in the preview is already in your downloads. Remove one to
          download it again in another quality.
        </p>
      )}

      {downloads.length > 0 ? (
        <ul className="wa-dl-list">
          {downloads.map((record) => {
            const item = getTitleById(record.titleId);
            if (!item) return null;
            const meta = downloadQualityMeta[record.quality];
            const percent = Math.round(record.progress);
            const done = record.status === "done";
            const paused = record.status === "paused";
            return (
              <li className="wa-dl-item" key={record.id}>
                <span className="wa-dl-thumb" aria-hidden="true">
                  <PosterBackdrop theme={item.theme} />
                </span>
                <div className="wa-dl-copy">
                  <button
                    type="button"
                    className="wa-dl-title"
                    onClick={() => onOpenDetail(item)}
                  >
                    {item.title}
                  </button>
                  <span>
                    {meta.label} · {meta.detail} · {formatSize(record.sizeMb)}
                  </span>
                  <div className="wa-dl-progress">
                    <div
                      className="wa-dl-bar"
                      data-done={done}
                      role="progressbar"
                      aria-label={`${item.title} download progress`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={percent}
                    >
                      <span style={{ width: `${percent}%` }} />
                    </div>
                    <em data-status={record.status}>
                      {downloadStatusLabel(record)}
                    </em>
                  </div>
                </div>
                <div className="wa-dl-actions">
                  {!done ? (
                    <button
                      type="button"
                      className="wa-dl-btn"
                      onClick={() => togglePause(record)}
                      aria-label={
                        paused
                          ? `Resume ${item.title} download`
                          : `Pause ${item.title} download`
                      }
                      title={paused ? "Resume" : "Pause"}
                    >
                      {paused ? (
                        <Play size={15} fill="currentColor" aria-hidden="true" />
                      ) : (
                        <Pause size={15} fill="currentColor" aria-hidden="true" />
                      )}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="wa-dl-btn wa-dl-btn--danger"
                    onClick={() => removeDownload(record)}
                    aria-label={`Remove ${item.title} download`}
                    title="Remove download"
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="wa-empty">
          <span className="wa-empty-icon" aria-hidden="true">
            <Download size={22} />
          </span>
          <h3>No downloads yet</h3>
          <p>
            Choose a title and quality above, then press Download. In the real
            Veda apps, downloads resume automatically when your connection comes
            back.
          </p>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Settings                                                                   */
/* -------------------------------------------------------------------------- */

function SettingsView() {
  const { notify } = useToast();
  const [settings, setSettings] = useSettings();
  const [watchlist] = useWatchlist();
  const [progress] = useProgress();
  const [downloads] = useDownloads();

  const historyCount = Object.values(progress).filter(
    (entry) => entry.seconds > 0,
  ).length;

  return (
    <div className="wa-view">
      <div className="wa-view-head">
        <div>
          <span className="wa-view-eyebrow">Settings</span>
          <h2>Make Veda yours.</h2>
          <p>
            These preferences live in this browser and apply straight away to
            the player, downloads and the rest of this preview.
          </p>
        </div>
      </div>

      <div className="wa-settings-grid">
        <section className="wa-setting-card" aria-labelledby="wa-setting-playback">
          <div className="wa-setting-head">
            <span className="wa-setting-icon" aria-hidden="true">
              <Play size={17} fill="currentColor" />
            </span>
            <div>
              <h3 id="wa-setting-playback">Playback</h3>
              <p>Quality and language defaults for every title.</p>
            </div>
          </div>

          <div className="wa-setting-row">
            <span>Streaming quality</span>
            <div
              className="wa-seg"
              role="group"
              aria-label="Streaming quality"
            >
              {QUALITY_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  data-active={settings.quality === option.value}
                  aria-pressed={settings.quality === option.value}
                  onClick={() =>
                    setSettings((previous) => ({
                      ...previous,
                      quality: option.value,
                    }))
                  }
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="wa-setting-hint">
              Currently: {QUALITY_LABELS[settings.quality]}. On slower
              connections Veda drops resolution before it ever drops playback.
            </p>
          </div>

          <div className="wa-setting-row">
            <span>Subtitles by default</span>
            <div
              className="wa-seg"
              role="group"
              aria-label="Default subtitles"
            >
              {SUBTITLE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  data-active={settings.subtitles === option.value}
                  aria-pressed={settings.subtitles === option.value}
                  onClick={() =>
                    setSettings((previous) => ({
                      ...previous,
                      subtitles: option.value,
                    }))
                  }
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="wa-setting-card" aria-labelledby="wa-setting-behaviour">
          <div className="wa-setting-head">
            <span className="wa-setting-icon" aria-hidden="true">
              <Settings size={17} />
            </span>
            <div>
              <h3 id="wa-setting-behaviour">Behaviour</h3>
              <p>Small choices that make watching feel effortless.</p>
            </div>
          </div>

          <div className="wa-toggle-row">
            <div>
              <strong id="wa-autoplay-label">Autoplay next episode</strong>
              <span>Start the next episode when one finishes.</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.autoplay}
              aria-labelledby="wa-autoplay-label"
              className="wa-switch"
              onClick={() =>
                setSettings((previous) => ({
                  ...previous,
                  autoplay: !previous.autoplay,
                }))
              }
            />
          </div>

          <div className="wa-toggle-row">
            <div>
              <strong id="wa-datasaver-label">Data saver</strong>
              <span>Cap streaming at 720p on mobile networks.</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.dataSaver}
              aria-labelledby="wa-datasaver-label"
              className="wa-switch"
              onClick={() =>
                setSettings((previous) => ({
                  ...previous,
                  dataSaver: !previous.dataSaver,
                }))
              }
            />
          </div>

          <p className="wa-setting-hint">
            Preferences apply to this preview only and are stored under{" "}
            <code>veda:webapp-settings</code>.
          </p>
        </section>

        <section
          className="wa-setting-card wa-setting-card--wide"
          aria-labelledby="wa-setting-data"
        >
          <div className="wa-setting-head">
            <span className="wa-setting-icon" aria-hidden="true">
              <ShieldCheck size={17} />
            </span>
            <div>
              <h3 id="wa-setting-data">Your data on this device</h3>
              <p>
                No account, no cloud and no tracking. Everything below lives in
                this browser&apos;s local storage and you are in charge of it.
              </p>
            </div>
          </div>

          <div className="wa-data-stats">
            <div className="wa-data-stat">
              <strong>{watchlist.length}</strong>
              <span>titles in My List</span>
            </div>
            <div className="wa-data-stat">
              <strong>{historyCount}</strong>
              <span>titles in watch history</span>
            </div>
            <div className="wa-data-stat">
              <strong>{downloads.length}</strong>
              <span>simulated downloads</span>
            </div>
          </div>

          <div className="wa-data-actions">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                clearWebAppHistory();
                notify("Watch history cleared", "success");
              }}
            >
              <Clock size={14} aria-hidden="true" />
              Clear watch history
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                clearWebAppDownloads();
                notify("Downloads cleared", "success");
              }}
            >
              <Download size={14} aria-hidden="true" />
              Clear downloads
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                resetWebAppData();
                notify("Web app preview reset to defaults", "success");
              }}
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reset everything
            </button>
          </div>

          <p className="wa-data-note">
            <ShieldCheck size={14} aria-hidden="true" />
            Resetting clears My List, watch progress, simulated downloads and
            preferences. It also clears the shared My List shown on the home
            page preview.
          </p>
        </section>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Detail sheet                                                               */
/* -------------------------------------------------------------------------- */

function DetailOverlay({
  item,
  saved,
  download,
  onToggleSaved,
  onPlay,
  onDownload,
  onClose,
}: {
  item: CatalogTitle;
  saved: boolean;
  download: DownloadRecord | undefined;
  onToggleSaved: () => void;
  onPlay: () => void;
  onDownload: () => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  let downloadLabel = "Download";
  if (download) {
    downloadLabel =
      download.status === "done"
        ? "Saved offline · view"
        : download.status === "paused"
          ? `Paused at ${Math.round(download.progress)}% · view`
          : `${downloadStatusLabel(download)} · view`;
  }

  return (
    <div
      className="wa-overlay"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="wa-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wa-sheet-title"
      >
        <div className="wa-sheet-hero">
          <PosterBackdrop theme={item.theme} />
          <div className="wa-sheet-hero-shade" aria-hidden="true" />
          <button
            ref={closeRef}
            type="button"
            className="wa-sheet-close"
            onClick={onClose}
            aria-label="Close details"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="wa-sheet-body">
          <span className="wa-kicker">
            {item.badge} · {item.genre}
          </span>
          <h2 id="wa-sheet-title">{item.title}</h2>
          <MetaRow item={item} />

          <p className="wa-sheet-quote">“{item.quote}”</p>
          <p className="wa-sheet-synopsis">{item.synopsis}</p>

          <div className="wa-sheet-facts">
            <span>Creator · {item.creator}</span>
            <span>Audio · {item.audio}</span>
            <span>Genres · {item.genres.join(", ")}</span>
          </div>

          <div className="wa-sheet-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={onPlay}>
              <Play size={18} fill="currentColor" aria-hidden="true" />
              Play now
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-lg"
              aria-pressed={saved}
              onClick={onToggleSaved}
            >
              {saved ? (
                <Check size={17} aria-hidden="true" />
              ) : (
                <Plus size={17} aria-hidden="true" />
              )}
              {saved ? "In My List" : "Add to My List"}
            </button>
            <button type="button" className="btn btn-ghost btn-lg" onClick={onDownload}>
              {download?.status === "done" ? (
                <Check size={17} aria-hidden="true" />
              ) : (
                <Download size={17} aria-hidden="true" />
              )}
              {downloadLabel}
            </button>
          </div>

          <p className="wa-sheet-note">
            Preview title — an original, fictional film with artwork drawn
            entirely in code.
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Player                                                                     */
/* -------------------------------------------------------------------------- */

function PlayerOverlay({
  item,
  startAt,
  quality,
  subtitles: preferredSubtitles,
  onClose,
}: {
  item: CatalogTitle;
  startAt: number;
  quality: PlaybackQuality;
  subtitles: SubtitleLanguage;
  onClose: (seconds: number, completed: boolean) => void;
}) {
  const duration = item.durationSeconds;
  const [seconds, setSeconds] = useState(() =>
    Math.min(duration, Math.max(0, Math.round(startAt))),
  );
  const [playing, setPlaying] = useState(true);
  const [volume, setVolume] = useState(72);
  const [muted, setMuted] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(preferredSubtitles !== "off");
  const [audioIndex, setAudioIndex] = useState(0);
  const playerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ seconds, completed: false });

  const completed = seconds >= duration;
  const playingNow = playing && !completed;
  const progressPercent = Math.min(100, (seconds / duration) * 100);
  const captionLine =
    CAPTION_LINES[Math.floor(seconds / 5) % CAPTION_LINES.length];
  const effectiveVolume = muted ? 0 : volume;

  useEffect(() => {
    stateRef.current = { seconds, completed };
  }, [seconds, completed]);

  useEffect(() => {
    playerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!playingNow) return;
    const timer = window.setInterval(() => {
      setSeconds((current) => Math.min(duration, current + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playingNow, duration]);

  const close = useCallback(() => {
    onClose(stateRef.current.seconds, stateRef.current.completed);
  }, [onClose]);

  const togglePlay = useCallback(() => {
    if (completed) {
      setSeconds(0);
      setPlaying(true);
      return;
    }
    setPlaying((value) => !value);
  }, [completed]);

  const seekBy = useCallback(
    (delta: number) => {
      setSeconds((current) =>
        Math.min(duration, Math.max(0, current + delta)),
      );
    },
    [duration],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest(
        "input, select, textarea, button, a, [contenteditable='true']",
      );
      if (event.key === " " && interactive) return;
      if (event.key === " " || event.key.toLowerCase() === "k") {
        event.preventDefault();
        togglePlay();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        seekBy(10);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        seekBy(-10);
      } else if (event.key.toLowerCase() === "m") {
        setMuted((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, seekBy, togglePlay]);

  const playLabel = completed ? "Replay" : playingNow ? "Pause" : "Play";

  return (
    <div className="wa-overlay wa-player-overlay">
      <div
        className="wa-player"
        role="dialog"
        aria-modal="true"
        aria-label={`Playing ${item.title}`}
        tabIndex={-1}
        ref={playerRef}
      >
        <div className="wa-player-stage" data-playing={playingNow}>
          <PosterBackdrop theme={item.theme} className="wa-player-art" />
          <div className="wa-player-shade" aria-hidden="true" />

          <div className="wa-player-top">
            <button type="button" className="wa-player-pill" onClick={close}>
              <ArrowLeft size={16} aria-hidden="true" />
              Close player
            </button>
            <div className="wa-player-heading">
              <span>
                {startAt > 5 && Math.abs(seconds - startAt) < 6
                  ? "Resuming"
                  : completed
                    ? "Finished"
                    : "Now playing"}
              </span>
              <strong>{item.title}</strong>
            </div>
            <span className="wa-player-quality">
              {QUALITY_LABELS[quality]}
            </span>
          </div>

          <div className="wa-player-center">
            <button
              type="button"
              className="wa-player-bigplay"
              onClick={togglePlay}
              aria-label={playLabel}
            >
              {completed ? (
                <RotateCcw size={28} aria-hidden="true" />
              ) : playingNow ? (
                <Pause size={28} fill="currentColor" aria-hidden="true" />
              ) : (
                <Play
                  size={28}
                  fill="currentColor"
                  aria-hidden="true"
                  className="wa-player-play-icon"
                />
              )}
            </button>
          </div>

          {captionsOn && !completed ? (
            <p className="wa-player-caption" key={captionLine}>
              {captionLine}
            </p>
          ) : null}

          <div className="wa-player-bottom">
            <div className="wa-player-seek">
              <span>{formatClock(seconds)}</span>
              <input
                type="range"
                min={0}
                max={duration}
                step={1}
                value={seconds}
                onChange={(event) => setSeconds(Number(event.target.value))}
                aria-label="Seek within title"
                aria-valuetext={`${formatClock(seconds)} of ${formatClock(duration)}`}
                style={
                  { "--fill": `${progressPercent}%` } as CSSProperties
                }
              />
              <span>-{formatClock(Math.max(0, duration - seconds))}</span>
            </div>

            <div className="wa-player-controls">
              <div className="wa-player-controls-group">
                <button
                  type="button"
                  className="wa-player-btn"
                  onClick={() => seekBy(-10)}
                  aria-label="Back 10 seconds"
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>10</span>
                </button>
                <button
                  type="button"
                  className="wa-player-btn wa-player-btn--play"
                  onClick={togglePlay}
                  aria-label={playLabel}
                >
                  {completed ? (
                    <RotateCcw size={20} aria-hidden="true" />
                  ) : playingNow ? (
                    <Pause size={20} fill="currentColor" aria-hidden="true" />
                  ) : (
                    <Play size={20} fill="currentColor" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  className="wa-player-btn"
                  onClick={() => seekBy(10)}
                  aria-label="Forward 10 seconds"
                >
                  <RotateCw size={16} aria-hidden="true" />
                  <span>10</span>
                </button>
              </div>

              <div className="wa-player-controls-group">
                <button
                  type="button"
                  className="wa-player-btn"
                  data-active={captionsOn}
                  aria-pressed={captionsOn}
                  onClick={() => setCaptionsOn((value) => !value)}
                >
                  <Captions size={16} aria-hidden="true" />
                  <span>{captionsOn ? "Subtitles on" : "Subtitles off"}</span>
                </button>
                <button
                  type="button"
                  className="wa-player-btn"
                  onClick={() =>
                    setAudioIndex(
                      (index) => (index + 1) % AUDIO_TRACKS.length,
                    )
                  }
                  aria-label={`Audio track: ${AUDIO_TRACKS[audioIndex]}. Click to change.`}
                >
                  <AudioLines size={16} aria-hidden="true" />
                  <span>{AUDIO_TRACKS[audioIndex]}</span>
                </button>
                <div className="wa-player-volume">
                  <button
                    type="button"
                    className="wa-player-btn wa-player-btn--icon"
                    onClick={() => setMuted((value) => !value)}
                    aria-label={
                      effectiveVolume === 0 ? "Unmute volume" : "Mute volume"
                    }
                  >
                    {effectiveVolume === 0 ? (
                      <VolumeX size={16} aria-hidden="true" />
                    ) : (
                      <Volume2 size={16} aria-hidden="true" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={effectiveVolume}
                    onChange={(event) => {
                      setMuted(false);
                      setVolume(Number(event.target.value));
                    }}
                    aria-label="Volume"
                  />
                </div>
              </div>
            </div>

            <p className="wa-player-note">
              Closing the player saves your place to Continue watching. Space
              plays or pauses, arrow keys skip 10 seconds, M mutes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Shell                                                                      */
/* -------------------------------------------------------------------------- */

export function WebApp() {
  const { notify } = useToast();
  const [view, setView] = useState<ViewId>("home");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [player, setPlayer] = useState<{ id: string; startAt: number } | null>(
    null,
  );
  const [watchlist, setWatchlist] = useWatchlist();
  const [progress] = useProgress();
  const [downloads, setDownloads] = useDownloads();
  const [settings] = useSettings();

  const hasActiveDownloads = downloads.some(
    (record) => record.status === "downloading",
  );

  /* Simulated download queue keeps moving while any download is active. */
  useEffect(() => {
    if (!hasActiveDownloads) return;
    const timer = window.setInterval(() => {
      downloadsStore.set((previous) =>
        previous.map((record) => {
          if (record.status !== "downloading") return record;
          const next = Math.min(
            100,
            record.progress +
              2.4 +
              ((Math.round(record.progress) + record.id.length) % 3),
          );
          return next >= 100
            ? { ...record, progress: 100, status: "done" }
            : { ...record, progress: next };
        }),
      );
    }, 600);
    return () => window.clearInterval(timer);
  }, [hasActiveDownloads]);

  const selected = selectedId ? getTitleById(selectedId) ?? null : null;
  const playingItem = player ? getTitleById(player.id) ?? null : null;
  const overlayOpen = Boolean(selected || playingItem);

  useEffect(() => {
    if (!overlayOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [overlayOpen]);

  const openDetail = useCallback((item: CatalogTitle) => {
    setSelectedId(item.id);
  }, []);

  const resumeSeconds = useCallback(
    (id: string) => {
      const entry = progress[id];
      const item = getTitleById(id);
      if (!entry || entry.completed || !item) return 0;
      return entry.seconds > 5 && entry.seconds < item.durationSeconds - 5
        ? entry.seconds
        : 0;
    },
    [progress],
  );

  const startPlayback = useCallback(
    (item: CatalogTitle, startAt = 0) => {
      setSelectedId(null);
      setPlayer({ id: item.id, startAt });
    },
    [],
  );

  const closePlayer = useCallback(
    (seconds: number, completed: boolean) => {
      if (!player) return;
      const item = getTitleById(player.id);
      saveProgress(player.id, seconds, completed);
      setPlayer(null);
      if (item && (seconds > 5 || completed)) {
        if (completed) {
          notify(`${item.title} finished — marked as watched`, "success");
        } else {
          notify(
            `${item.title} saved at ${formatClock(seconds)} in Continue watching`,
            "success",
          );
        }
      }
    },
    [notify, player],
  );

  const toggleWatchlist = useCallback(
    (item: CatalogTitle) => {
      const saved = watchlist.includes(item.id);
      setWatchlist((previous) =>
        saved
          ? previous.filter((id) => id !== item.id)
          : [...previous, item.id],
      );
      if (saved) {
        notify(`${item.title} removed from My List`);
      } else {
        notify(`${item.title} added to My List`, "success");
      }
    },
    [notify, setWatchlist, watchlist],
  );

  const handleDetailDownload = useCallback(
    (item: CatalogTitle) => {
      const existing = downloads.find(
        (record) => record.titleId === item.id,
      );
      if (existing) {
        setSelectedId(null);
        setView("downloads");
        notify(`Opening your downloads for ${item.title}`);
        return;
      }
      const record = makeDownloadRecord(item, "high");
      setDownloads((previous) => [record, ...previous]);
      notify(
        `Downloading ${item.title} · ${downloadQualityMeta.high.label} (${formatSize(record.sizeMb)})`,
        "success",
      );
    },
    [downloads, notify, setDownloads],
  );

  const selectedDownload = selected
    ? downloads.find((record) => record.titleId === selected.id)
    : undefined;

  const counts: Partial<Record<ViewId, number>> = {
    mylist: watchlist.length,
    downloads: downloads.length,
  };

  const searchCount =
    view === "search"
      ? 0
      : undefined;

  void searchCount;

  return (
    <>
      <div className="wa-shell card">
        <header className="wa-topbar">
          <div className="wa-brand">
            <VedaMark iconOnly href="/" label="Veda home" />
            <span className="wa-brand-divider" aria-hidden="true" />
            <span className="wa-brand-label">Web App</span>
            <span className="wa-preview-badge">Preview</span>
          </div>
          <div className="wa-topbar-actions">
            <span className="wa-local-pill">
              <ShieldCheck size={13} aria-hidden="true" />
              Saved in this browser
            </span>
            <Link
              href="/download"
              className="btn btn-ghost btn-sm wa-topbar-btn"
            >
              <Download size={14} aria-hidden="true" />
              Get native apps
            </Link>
          </div>
        </header>

        <div className="wa-body">
          <nav className="wa-nav" aria-label="Web app sections">
            {NAV_ITEMS.map((entry) => {
              const Icon = entry.icon;
              const active = view === entry.id;
              const count = counts[entry.id];
              return (
                <button
                  key={entry.id}
                  type="button"
                  className="wa-nav-item"
                  data-active={active}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setView(entry.id)}
                >
                  <Icon
                    size={17}
                    aria-hidden="true"
                    fill={entry.id === "mylist" && active ? "currentColor" : "none"}
                  />
                  <span>{entry.label}</span>
                  {typeof count === "number" && count > 0 ? (
                    <span className="wa-nav-badge">{count}</span>
                  ) : null}
                </button>
              );
            })}

            <div className="wa-nav-foot">
              <span>
                <ShieldCheck size={13} aria-hidden="true" />
                No account needed
              </span>
              <p>
                Preview data stays in this browser. Nothing is uploaded.
              </p>
            </div>
          </nav>

          <div className="wa-main">
            {view === "home" ? (
              <HomeView onOpenDetail={openDetail} onPlay={startPlayback} />
            ) : null}
            {view === "search" ? <SearchView onOpenDetail={openDetail} /> : null}
            {view === "mylist" ? (
              <MyListView
                onOpenDetail={openDetail}
                onBrowse={() => setView("search")}
              />
            ) : null}
            {view === "downloads" ? (
              <DownloadsView onOpenDetail={openDetail} />
            ) : null}
            {view === "settings" ? <SettingsView /> : null}
          </div>
        </div>
      </div>

      {selected ? (
        <DetailOverlay
          item={selected}
          saved={watchlist.includes(selected.id)}
          download={selectedDownload}
          onToggleSaved={() => toggleWatchlist(selected)}
          onPlay={() => startPlayback(selected, resumeSeconds(selected.id))}
          onDownload={() => handleDetailDownload(selected)}
          onClose={() => setSelectedId(null)}
        />
      ) : null}

      {playingItem && player ? (
        <PlayerOverlay
          key={`${player.id}-${player.startAt}`}
          item={playingItem}
          startAt={player.startAt}
          quality={settings.quality}
          subtitles={settings.subtitles}
          onClose={closePlayer}
        />
      ) : null}
    </>
  );
}

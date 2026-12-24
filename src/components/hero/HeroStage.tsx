"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AudioLines,
  BatteryFull,
  Captions,
  Cast,
  ChevronLeft,
  Download,
  House,
  Library,
  MonitorPlay,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Search,
  Settings,
  SignalHigh,
  Sparkles,
  Wifi,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { PosterBackdrop } from "@/components/art/PosterArt";
import { catalogTitles, heroPlaylistIds, type CatalogTitle } from "@/data/content";
import { VEDA_PLAY_EVENT, type PlayPreviewDetail } from "@/lib/events";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const heroPlaylist: CatalogTitle[] = heroPlaylistIds
  .map((id) => catalogTitles.find((item) => item.id === id))
  .filter((item): item is CatalogTitle => Boolean(item));

const QUALITY_OPTIONS = ["4K HDR", "1080p", "Auto"] as const;
const AUDIO_OPTIONS = ["English · 5.1", "Hindi · 5.1", "Original · Stereo"] as const;
const EASE_SOFT = [0.16, 1, 0.3, 1] as const;

const PHONE_RAIL = [
  { id: "raag", progress: "64%" },
  { id: "orbit-9", progress: "31%" },
  { id: "the-last-monsoon", progress: "82%" },
];

function formatTime(totalSeconds: number) {
  const safe = Math.max(0, Math.round(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function HeroStage() {
  const reduceMotion = useSafeReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const [playback, setPlayback] = useState({ index: 0, progress: 27 });
  const [pausedByUser, setPausedByUser] = useState(false);
  const [startedByUser, setStartedByUser] = useState(false);
  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [qualityIndex, setQualityIndex] = useState(0);
  const [audioIndex, setAudioIndex] = useState(0);

  const title = heroPlaylist[playback.index] ?? heroPlaylist[0];

  /* Visitors who prefer reduced motion start paused, but can opt in to play. */
  const playing = startedByUser || (!reduceMotion && !pausedByUser);

  const togglePlaying = useCallback(() => {
    if (startedByUser || (!reduceMotion && !pausedByUser)) {
      setPausedByUser(true);
      setStartedByUser(false);
    } else {
      setPausedByUser(false);
      setStartedByUser(true);
    }
  }, [pausedByUser, reduceMotion, startedByUser]);

  /* Preview timeline — roughly 50 seconds per title */
  useEffect(() => {
    if (!playing || heroPlaylist.length === 0) return;
    const interval = window.setInterval(() => {
      setPlayback((previous) => {
        const next = previous.progress + 0.2;
        if (next >= 100) {
          return {
            index: (previous.index + 1) % heroPlaylist.length,
            progress: 0,
          };
        }
        return { index: previous.index, progress: next };
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [playing]);

  /* Deep-link from the catalog preview: "Play preview" jumps straight here */
  useEffect(() => {
    const handler = (event: Event) => {
      const id = (event as CustomEvent<PlayPreviewDetail>).detail?.id;
      if (!id) return;
      const nextIndex = heroPlaylist.findIndex((item) => item.id === id);
      if (nextIndex === -1) return;
      setPlayback({ index: nextIndex, progress: 0 });
      setPausedByUser(false);
      setStartedByUser(true);
    };

    window.addEventListener(VEDA_PLAY_EVENT, handler);
    return () => window.removeEventListener(VEDA_PLAY_EVENT, handler);
  }, []);

  const seek = (value: number) => {
    setPlayback((previous) => ({
      ...previous,
      progress: Math.max(0, Math.min(100, value)),
    }));
  };

  const skip = (seconds: number) => {
    if (!title) return;
    const deltaPercent = (seconds / title.durationSeconds) * 100;
    setPlayback((previous) => {
      const next = previous.progress + deltaPercent;
      if (next >= 100) {
        return { index: (previous.index + 1) % heroPlaylist.length, progress: 0 };
      }
      return {
        index: previous.index,
        progress: Math.max(0, Math.min(100, next)),
      };
    });
  };

  const currentSeconds = title ? (playback.progress / 100) * title.durationSeconds : 0;
  const quality = QUALITY_OPTIONS[qualityIndex % QUALITY_OPTIONS.length];
  const audio = AUDIO_OPTIONS[audioIndex % AUDIO_OPTIONS.length];

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const node = stageRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty("--tilt-x", `${(-y * 2.1).toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${(x * 2.6).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    const node = stageRef.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
  };

  const stageStyle = {
    "--stage-accent": title?.accent ?? "#ff7a5c",
    "--stage-accent-2": title?.accent2 ?? "#3cc7d8",
  } as CSSProperties;

  if (!title) return null;

  return (
    <div
      ref={stageRef}
      className="hero-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="hero-stage-glow" aria-hidden="true" />

      <div className="hero-stage-rig">
        <div className="stage-phone" aria-hidden="true">
          <PhonePreview />
        </div>

        <div
          className="stage-tv"
          role="region"
          aria-label="Interactive Veda player preview"
          style={stageStyle}
        >
          <div className="tv-frame">
            <div className="tv-screen">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={title.id}
                  className="tv-backdrop-layer"
                  initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE_SOFT }}
                >
                  <PosterBackdrop theme={title.theme} />
                </motion.div>
              </AnimatePresence>
              <div className="tv-shade" aria-hidden="true" />
              <div className="tv-grain" aria-hidden="true" />

              <div className="tv-ui">
                <div className="tv-top">
                  <div className="tv-top-left">
                    <span className="tv-back" aria-hidden="true">
                      <ChevronLeft size={16} />
                    </span>
                    <div className="tv-top-copy">
                      <span className="tv-top-kicker">Now playing</span>
                      <span className="tv-top-title">{title.title}</span>
                    </div>
                  </div>
                  <div className="tv-top-right">
                    <span className="tv-badge">{quality}</span>
                    <span className="tv-badge tv-badge--ghost" aria-hidden="true">
                      <Settings size={13} />
                    </span>
                  </div>
                </div>

                <div className="tv-center">
                  <button
                    type="button"
                    className="tv-skip"
                    onClick={() => skip(-10)}
                    aria-label="Go back 10 seconds"
                  >
                    <RotateCcw size={18} aria-hidden="true" />
                    <span>10</span>
                  </button>
                  <button
                    type="button"
                    className="tv-play"
                    onClick={togglePlaying}
                    aria-label={playing ? "Pause preview" : "Play preview"}
                  >
                    {playing ? (
                      <Pause size={24} fill="currentColor" aria-hidden="true" />
                    ) : (
                      <Play
                        size={24}
                        fill="currentColor"
                        aria-hidden="true"
                        className="tv-play-icon"
                      />
                    )}
                  </button>
                  <button
                    type="button"
                    className="tv-skip"
                    onClick={() => skip(10)}
                    aria-label="Skip ahead 10 seconds"
                  >
                    <RotateCw size={18} aria-hidden="true" />
                    <span>10</span>
                  </button>
                </div>

                <div className="tv-bottom">
                  <div className="tv-caption-wrap">
                    <AnimatePresence mode="wait" initial={false}>
                      {subtitlesOn ? (
                        <motion.p
                          key={`${title.id}-caption`}
                          className="tv-caption"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: reduceMotion ? 0 : 0.28 }}
                        >
                          {title.quote}
                        </motion.p>
                      ) : (
                        <motion.p
                          key="caption-off"
                          className="tv-caption tv-caption--off"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: reduceMotion ? 0 : 0.2 }}
                        >
                          Subtitles off
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="tv-progress">
                    <span className="tv-time">{formatTime(currentSeconds)}</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={0.1}
                      value={Number(playback.progress.toFixed(1))}
                      onChange={(event) => seek(Number(event.target.value))}
                      className="tv-range"
                      style={{ "--progress": `${playback.progress}%` } as CSSProperties}
                      aria-label="Seek within preview"
                      aria-valuetext={`${formatTime(currentSeconds)} of ${formatTime(title.durationSeconds)}`}
                    />
                    <span className="tv-time">{formatTime(title.durationSeconds)}</span>
                  </div>

                  <div className="tv-controls">
                    <button
                      type="button"
                      className="tv-control"
                      data-active={subtitlesOn}
                      aria-pressed={subtitlesOn}
                      onClick={() => setSubtitlesOn((value) => !value)}
                    >
                      <Captions size={15} aria-hidden="true" />
                      <span>Subtitles</span>
                    </button>
                    <button
                      type="button"
                      className="tv-control"
                      aria-label={`Change audio track. Current track: ${audio}`}
                      onClick={() =>
                        setAudioIndex((value) => (value + 1) % AUDIO_OPTIONS.length)
                      }
                    >
                      <AudioLines size={15} aria-hidden="true" />
                      <span>{audio}</span>
                    </button>
                    <button
                      type="button"
                      className="tv-control"
                      aria-label={`Change video quality. Current quality: ${quality}`}
                      onClick={() =>
                        setQualityIndex((value) => (value + 1) % QUALITY_OPTIONS.length)
                      }
                    >
                      <MonitorPlay size={15} aria-hidden="true" />
                      <span>{quality}</span>
                    </button>
                    <span className="tv-controls-spacer" />
                    <span className="tv-control tv-control--ghost">
                      <Cast size={15} aria-hidden="true" />
                      <span>Living Room TV</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-chip hero-chip--one" aria-hidden="true">
          <Sparkles size={14} />
          <span>4K HDR · Spatial audio</span>
        </div>
        <div className="hero-chip hero-chip--two" aria-hidden="true">
          <Cast size={14} />
          <span>Cast ready · One tap to TV</span>
        </div>
        <div className="hero-chip hero-chip--three" aria-hidden="true">
          <Download size={14} />
          <span>Offline · Watch anywhere</span>
        </div>
      </div>

      <p className="hero-stage-hint">
        <span className="status-dot" aria-hidden="true" />
        Interactive preview — press play, seek, or switch subtitles and audio.
      </p>
    </div>
  );
}

function PhonePreview() {
  const phoneHero = catalogTitles[0];
  const rail = PHONE_RAIL.map((entry) => ({
    ...entry,
    item: catalogTitles.find((title) => title.id === entry.id),
  })).filter((entry): entry is { id: string; progress: string; item: CatalogTitle } =>
    Boolean(entry.item),
  );

  return (
    <div className="phone-frame">
      <div className="phone-screen">
        <div className="phone-island" />
        <div className="phone-status">
          <span>9:41</span>
          <span className="phone-status-icons">
            <SignalHigh size={10} />
            <Wifi size={10} />
            <BatteryFull size={12} />
          </span>
        </div>

        <div className="phone-greeting">
          <div>
            <span>Good evening,</span>
            <strong>Aarav</strong>
          </div>
          <span className="phone-avatar">A</span>
        </div>

        <div className="phone-search">
          <Search size={10} aria-hidden="true" />
          <span>Search movies, shows, live…</span>
        </div>

        <div className="phone-feature">
          <PosterBackdrop theme={phoneHero.theme} />
          <div className="phone-feature-shade" />
          <div className="phone-feature-content">
            <span className="phone-kicker">Veda Original</span>
            <strong>{phoneHero.title}</strong>
            <div className="phone-tags">
              <span>Sci-Fi</span>
              <span>Thriller</span>
            </div>
            <span className="phone-watch">
              <Play size={8} fill="currentColor" />
              Watch now
            </span>
          </div>
        </div>

        <div className="phone-rail-head">
          <span>Continue watching</span>
          <em>See all</em>
        </div>
        <div className="phone-rail">
          {rail.map(({ item, progress }) => (
            <div className="phone-thumb" key={item.id}>
              <div className="phone-thumb-art">
                <PosterBackdrop theme={item.theme} />
                <span className="phone-thumb-play">
                  <Play size={7} fill="currentColor" />
                </span>
              </div>
              <span className="phone-thumb-title">{item.title}</span>
              <span className="phone-thumb-bar">
                <i style={{ width: progress }} />
              </span>
            </div>
          ))}
        </div>

        <div className="phone-nav">
          <span data-active="true">
            <House size={12} />
            Home
          </span>
          <span>
            <Search size={12} />
            Search
          </span>
          <span>
            <Download size={12} />
            Downloads
          </span>
          <span>
            <Library size={12} />
            Library
          </span>
        </div>
      </div>
    </div>
  );
}

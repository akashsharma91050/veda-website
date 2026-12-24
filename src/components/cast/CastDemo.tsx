"use client";

import {
  Cast,
  Check,
  LoaderCircle,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Tv,
  Volume2,
  VolumeX,
  Wifi,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PosterBackdrop } from "@/components/art/PosterArt";
import { useToast } from "@/components/layout/Toast";
import { castDevices, type CastDevice } from "@/data/cast";
import { catalogTitles } from "@/data/content";
import { formatClock } from "@/lib/webapp-store";

const demoTitle = catalogTitles.find((title) => title.id === "neon-dhara") ?? catalogTitles[0];
const duration = demoTitle.durationSeconds;

type Phase = "idle" | "picking" | "connecting" | "connected";
type CaptionMode = "English" | "Off";

const audioTracks = ["English · 5.1", "Hindi · 5.1", "English · Stereo (described)"] as const;

const captionLines = [
  "The city remembers everything.",
  "Even the rain keeps a record of who stood here.",
  "You came back.",
  "I never really left.",
  "Then help me find the evening that shouldn't exist.",
  "Every light in Mumbai is watching.",
];

function DeviceGlyph({ device }: { device: CastDevice }) {
  if (device.protocol === "Veda Cast") return <Wifi size={17} aria-hidden="true" />;
  return <Tv size={17} aria-hidden="true" />;
}

/**
 * Interactive casting demo for the /cast page: pick a screen, watch it
 * connect and control the playing title from a phone mock-up.
 */
export function CastDemo() {
  const { notify } = useToast();
  const [phase, setPhase] = useState<Phase>("idle");
  const [activeDevice, setActiveDevice] = useState<CastDevice | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);
  const [seconds, setSeconds] = useState(755);
  const [volume, setVolume] = useState(70);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState<CaptionMode>("English");
  const [audioIndex, setAudioIndex] = useState(0);
  const connectTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (connectTimer.current) window.clearTimeout(connectTimer.current);
    };
  }, []);

  useEffect(() => {
    if (phase !== "connected" || !playing) return;
    const timer = window.setInterval(() => {
      setSeconds((current) => (current + 1 >= duration ? 0 : current + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, playing]);

  const pickDevice = useCallback(
    (device: CastDevice) => {
      if (connectTimer.current) window.clearTimeout(connectTimer.current);
      setPendingId(device.id);
      setPhase("connecting");
      connectTimer.current = window.setTimeout(() => {
        const found = castDevices.find((item) => item.id === device.id) ?? device;
        setActiveDevice(found);
        setPendingId(null);
        setPhase("connected");
        setPlaying(true);
        setSeconds(755);
        notify(`Connected to ${found.name}`, "success");
      }, 1050);
    },
    [notify],
  );

  const disconnect = useCallback(() => {
    if (connectTimer.current) window.clearTimeout(connectTimer.current);
    const previous = activeDevice?.name;
    setActiveDevice(null);
    setPendingId(null);
    setPhase("picking");
    setPlaying(true);
    if (previous) notify(`Disconnected from ${previous}`);
  }, [activeDevice, notify]);

  const cancelPicking = () => {
    if (connectTimer.current) window.clearTimeout(connectTimer.current);
    setPendingId(null);
    setPhase(activeDevice ? "connected" : "idle");
  };

  const pendingDevice = castDevices.find((device) => device.id === pendingId) ?? null;
  const captionLine = captionLines[Math.floor(seconds / 7) % captionLines.length];
  const progressPercent = Math.min(100, (seconds / duration) * 100);
  const effectiveVolume = muted ? 0 : volume;
  const seekBy = (delta: number) => {
    setSeconds((current) => Math.min(duration - 1, Math.max(0, current + delta)));
  };

  return (
    <div className="cast-demo">
      <div className="cast-stage">
        {/* The TV */}
        <div className="cast-tv" data-phase={phase}>
          <div className="cast-tv-frame">
            {phase === "connected" && activeDevice ? (
              <>
                <PosterBackdrop theme={demoTitle.theme} className="cast-tv-art" />
                <div className="cast-tv-shade" aria-hidden="true" />
                <div className="cast-tv-top">
                  <span className="cast-tv-live">
                    <span className="status-dot" aria-hidden="true" />
                    Playing on {activeDevice.name}
                  </span>
                  <span className="cast-tv-quality">{demoTitle.quality}</span>
                </div>
                <div className="cast-tv-copy">
                  <span className="cast-tv-kicker">{demoTitle.badge}</span>
                  <h3>{demoTitle.title}</h3>
                  <div className="cast-tv-meta">
                    <span>{demoTitle.year}</span>
                    <i aria-hidden="true" />
                    <span>{demoTitle.rating} ★</span>
                    <i aria-hidden="true" />
                    <span>{demoTitle.maturity}</span>
                    <i aria-hidden="true" />
                    <span>{demoTitle.duration}</span>
                  </div>
                </div>
                {captions === "English" ? (
                  <p className="cast-tv-caption" key={captionLine}>
                    {captionLine}
                  </p>
                ) : null}
                <div className="cast-tv-bottom">
                  <div className="cast-tv-progress" aria-hidden="true">
                    <span style={{ width: `${progressPercent}%` }} />
                  </div>
                  <div className="cast-tv-status">
                    <span>
                      {formatClock(seconds)} / {formatClock(duration)}
                    </span>
                    <span className="cast-tv-eq" data-playing={playing} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>{playing ? "Playing" : "Paused"} · {audioTracks[audioIndex]}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="cast-tv-standby">
                <div className="cast-tv-ripple" aria-hidden="true">
                  {phase === "connecting" ? (
                    <LoaderCircle size={36} className="spin" />
                  ) : (
                    <Cast size={38} strokeWidth={1.5} />
                  )}
                </div>
                <strong>
                  {phase === "picking"
                    ? "Choose a screen on your phone"
                    : phase === "connecting"
                      ? `Connecting to ${pendingDevice?.name ?? "your TV"}…`
                      : "Ready to cast"}
                </strong>
                <span>
                  {phase === "picking"
                    ? "Devices on this Wi-Fi show up automatically — no codes, no menus."
                    : phase === "connecting"
                      ? "Holding your place until the big screen wakes up."
                      : "Tap “Cast to a screen” on the phone to see Veda in action."}
                </span>
              </div>
            )}
          </div>
          <div className="cast-tv-stand" aria-hidden="true">
            <span />
          </div>
        </div>

        {/* The phone */}
        <div className="cast-phone">
          <div className="cast-phone-speaker" aria-hidden="true" />
          <div className="cast-phone-screen">
            <div className="cast-phone-top">
              <span className="cast-phone-brand">
                <Cast size={14} aria-hidden="true" />
                Veda Cast
              </span>
              {phase === "connected" ? (
                <span className="cast-phone-live">
                  <span className="status-dot" aria-hidden="true" />
                  Live
                </span>
              ) : (
                <span className="cast-phone-wifi">
                  <Wifi size={13} aria-hidden="true" />
                  Same Wi-Fi
                </span>
              )}
            </div>

            <div className="cast-phone-title">
              <div className="cast-phone-poster">
                <PosterBackdrop theme={demoTitle.theme} />
                <div className="cast-phone-poster-shade" aria-hidden="true" />
                <div className="cast-phone-poster-copy">
                  <span>{demoTitle.badge}</span>
                  <strong>{demoTitle.title}</strong>
                  <em>
                    {demoTitle.year} · {demoTitle.quality}
                  </em>
                </div>
              </div>
              <p>{demoTitle.tagline}</p>
            </div>

            {phase === "idle" ? (
              <div className="cast-phone-panel">
                <button
                  type="button"
                  className="btn btn-primary cast-phone-main"
                  onClick={() => setPhase("picking")}
                >
                  <Cast size={17} aria-hidden="true" />
                  Cast to a screen
                </button>
                <p className="cast-phone-hint">
                  Make sure your TV or Chromecast is on the same Wi-Fi network.
                </p>
              </div>
            ) : null}

            {phase === "picking" ? (
              <div className="cast-phone-panel cast-phone-panel--list">
                <div className="cast-phone-panel-head">
                  <span>Choose a screen</span>
                  <button
                    type="button"
                    className="cast-phone-close"
                    onClick={cancelPicking}
                    aria-label="Close device list"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
                <ul className="cast-device-list">
                  {castDevices.map((device) => (
                    <li key={device.id}>
                      <button
                        type="button"
                        className="cast-device"
                        onClick={() => pickDevice(device)}
                      >
                        <span className="cast-device-icon" aria-hidden="true">
                          <DeviceGlyph device={device} />
                        </span>
                        <span className="cast-device-copy">
                          <strong>{device.name}</strong>
                          <em>
                            {device.kind} · {device.room}
                          </em>
                        </span>
                        <span className="cast-device-proto">{device.protocol}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {phase === "connecting" ? (
              <div className="cast-phone-panel cast-phone-connecting" role="status">
                <LoaderCircle size={22} className="spin" aria-hidden="true" />
                <div>
                  <strong>Connecting to {pendingDevice?.name ?? "your TV"}…</strong>
                  <span>Securing the session on your local network.</span>
                </div>
                <button type="button" className="btn btn-ghost btn-sm" onClick={cancelPicking}>
                  Cancel
                </button>
              </div>
            ) : null}

            {phase === "connected" && activeDevice ? (
              <div className="cast-phone-panel cast-phone-controls">
                <div className="cast-phone-target">
                  <span className="cast-device-icon" aria-hidden="true">
                    <DeviceGlyph device={activeDevice} />
                  </span>
                  <div>
                    <strong>Playing on {activeDevice.name}</strong>
                    <span>
                      {activeDevice.kind} · {activeDevice.protocol}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="cast-phone-close"
                    onClick={disconnect}
                    aria-label="Stop casting"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>

                <div className="cast-phone-seek">
                  <input
                    type="range"
                    min={0}
                    max={duration - 1}
                    step={1}
                    value={seconds}
                    onChange={(event) => setSeconds(Number(event.target.value))}
                    aria-label="Seek within title"
                    style={{
                      background: `linear-gradient(90deg, var(--coral) ${progressPercent}%, rgba(255,255,255,0.12) ${progressPercent}%)`,
                    }}
                  />
                  <div>
                    <span>{formatClock(seconds)}</span>
                    <span>-{formatClock(duration - seconds)}</span>
                  </div>
                </div>

                <div className="cast-phone-transport">
                  <button
                    type="button"
                    className="cast-control-btn"
                    onClick={() => seekBy(-10)}
                    aria-label="Back 10 seconds"
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                    10
                  </button>
                  <button
                    type="button"
                    className="cast-play-btn"
                    onClick={() => setPlaying((value) => !value)}
                    aria-label={playing ? "Pause on TV" : "Play on TV"}
                  >
                    {playing ? (
                      <Pause size={21} fill="currentColor" aria-hidden="true" />
                    ) : (
                      <Play size={21} fill="currentColor" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    className="cast-control-btn"
                    onClick={() => seekBy(10)}
                    aria-label="Forward 10 seconds"
                  >
                    <SkipForward size={15} aria-hidden="true" />
                    10
                  </button>
                </div>

                <div className="cast-phone-tracks">
                  <button
                    type="button"
                    className="cast-track-btn"
                    onClick={() => setCaptions((mode) => (mode === "English" ? "Off" : "English"))}
                    aria-pressed={captions === "English"}
                  >
                    <span>Captions</span>
                    <strong>{captions}</strong>
                  </button>
                  <button
                    type="button"
                    className="cast-track-btn"
                    onClick={() => setAudioIndex((index) => (index + 1) % audioTracks.length)}
                  >
                    <span>Audio</span>
                    <strong>{audioTracks[audioIndex]}</strong>
                  </button>
                </div>

                <div className="cast-phone-volume">
                  <button
                    type="button"
                    className="cast-volume-btn"
                    onClick={() => setMuted((value) => !value)}
                    aria-label={muted ? "Unmute TV volume" : "Mute TV volume"}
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
                    aria-label="TV volume"
                  />
                  <span>{effectiveVolume}%</span>
                </div>

                <p className="cast-phone-note">
                  <Check size={13} aria-hidden="true" />
                  Lock your phone — playback keeps going on the TV.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="cast-demo-foot">
        <span className="cast-demo-badge">
          <SparkleDot />
          Interactive preview
        </span>
        <p>
          This is a live simulation of Veda&apos;s cast controls. In the real app,
          the same steps connect your phone to Google Cast or DLNA screens on your
          own Wi-Fi.
        </p>
      </div>
    </div>
  );
}

function SparkleDot() {
  return <span className="cast-demo-dot" aria-hidden="true" />;
}

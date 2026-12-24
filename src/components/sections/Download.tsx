import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Download as DownloadIcon,
  Globe,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Tv,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { FaAndroid, FaApple, FaGooglePlay, FaLinux, FaWindows } from "react-icons/fa";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { siteConfig } from "@/config/site";

const androidNotes = [
  "A brand-new Veda interface with faster rails, smarter search and instant resume.",
  "4K HDR playback with smoother seeking and cinema-grade colour.",
  "Cast controls for audio and subtitles stay right in your hand.",
  "Offline downloads resume automatically after network drops.",
];

const desktopNotes = [
  "Native keyboard shortcuts, picture-in-picture and background downloads.",
  "Direct local-folder playback without uploading a single file.",
  "One library, synced watch progress and the same calm design as mobile.",
  "Built for Windows, macOS and Linux from the same stable release.",
];

const desktopPlatforms = [
  {
    id: "windows-x64",
    label: "Windows — Intel / AMD (x64)",
    meta: "64-bit installer · Most PCs",
    href: siteConfig.links.windows,
    icon: <FaWindows size={19} aria-hidden="true" />,
    fallback: "The Windows x64 build is being finalised and will appear here shortly.",
  },
  {
    id: "windows-arm",
    label: "Windows — ARM / Snapdragon (ARM64)",
    meta: "64-bit installer · Copilot+ PCs",
    href: siteConfig.links.windowsArm,
    icon: <FaWindows size={19} aria-hidden="true" />,
    fallback: "The Windows ARM build is being finalised and will appear here shortly.",
  },
  {
    id: "macos",
    label: "macOS — Apple silicon & Intel",
    meta: "Universal app · macOS 13+",
    href: siteConfig.links.macos,
    icon: <FaApple size={21} aria-hidden="true" />,
    fallback: "The macOS build is being notarised and will appear here shortly.",
  },
  {
    id: "linux",
    label: "Linux — AppImage / .deb",
    meta: "x64 · Debian, Ubuntu, Fedora, Arch",
    href: siteConfig.links.linux,
    icon: <FaLinux size={20} aria-hidden="true" />,
    fallback: "The Linux build is being packaged and will appear here shortly.",
  },
];

export function Download() {
  return (
    <section id="download" className="section download-section" aria-labelledby="download-title">
      <div className="container">
        <div className="section-head section-head--center">
          <Reveal>
            <span className="eyebrow eyebrow--center">
              <span className="eyebrow-line" aria-hidden="true" />
              Download
              <span className="eyebrow-line" aria-hidden="true" />
            </span>
            <h2 id="download-title" className="section-title">
              Ready to hit play<span className="accent-dot">?</span>
            </h2>
            <p className="section-lead">
              Grab the latest stable build of Veda and turn any screen into the
              best seat in the house.
            </p>
            <Link href="/download" className="text-link download-all-link">
              Compare every build &amp; read the install guides
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="download-stack">
          {/* Web app */}
          <Reveal>
            <article className="card web-card">
              <div className="web-card-left">
                <span className="release-icon" aria-hidden="true">
                  <Globe size={26} />
                </span>
                <div>
                  <h3>Veda for Web</h3>
                  <p>Open Veda in your browser. Nothing to install, everything in sync.</p>
                </div>
              </div>
              <Link href="/web-app" className="btn btn-primary web-card-cta">
                Open Web App
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </article>
          </Reveal>

          <div className="release-grid">
            {/* Android & TV */}
            <Reveal delay={0.05}>
              <article className="card release-card">
                <div className="release-head">
                  <span className="release-icon" aria-hidden="true">
                    <FaAndroid size={24} />
                  </span>
                  <div>
                    <h3>Veda for Android &amp; TV</h3>
                    <p>Big-screen ready. Remote friendly. Built for every couch.</p>
                  </div>
                </div>

                <div className="release-version-row">
                  <div>
                    <span className="release-tag">
                      <span className="status-dot" aria-hidden="true" />
                      {siteConfig.release.label}
                    </span>
                    <strong className="release-version">
                      v{siteConfig.release.version}
                    </strong>
                    <p className="release-meta">
                      Released {siteConfig.release.released} · {siteConfig.release.size} ·{" "}
                      {siteConfig.release.channel}
                    </p>
                  </div>
                </div>

                <div className="release-actions">
                  <SmartLink
                    href={siteConfig.links.apk}
                    className="btn btn-primary"
                    fallbackMessage="The Android build is being signed and will be live here shortly."
                  >
                    <DownloadIcon size={17} aria-hidden="true" />
                    Download APK
                  </SmartLink>
                  <SmartLink
                    href={siteConfig.links.playStore}
                    className="btn btn-ghost"
                    fallbackMessage="The Google Play listing is coming soon. The direct APK will be available here first."
                  >
                    <FaGooglePlay size={15} aria-hidden="true" />
                    Get it on Google Play
                  </SmartLink>
                </div>

                <details className="release-details">
                  <summary>
                    <span>All variants &amp; release notes</span>
                    <ChevronDown size={18} aria-hidden="true" className="release-chevron" />
                  </summary>
                  <div className="release-details-body">
                    <ul>
                      {androidNotes.map((note) => (
                        <li key={note}>
                          <Check size={15} aria-hidden="true" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="release-compat">
                      <Tv size={15} aria-hidden="true" />
                      One universal build for Android 8.0+ phones and tablets, Android TV,
                      Google TV and Fire TV.
                    </p>
                  </div>
                </details>
              </article>
            </Reveal>

            {/* Desktop */}
            <Reveal delay={0.1}>
              <article className="card release-card">
                <div className="release-head">
                  <span className="release-icon" aria-hidden="true">
                    <Monitor size={24} />
                  </span>
                  <div>
                    <h3>Veda for Desktop</h3>
                    <p>{siteConfig.desktopRelease.note}</p>
                  </div>
                </div>

                <div className="release-version-row">
                  <div>
                    <span className="release-tag">
                      <span className="status-dot" aria-hidden="true" />
                      {siteConfig.desktopRelease.label}
                    </span>
                    <strong className="release-version">
                      v{siteConfig.desktopRelease.version}
                    </strong>
                    <p className="release-meta">
                      Released {siteConfig.desktopRelease.released} · Pick the build that matches
                      your device below
                    </p>
                  </div>
                </div>

                <ul className="platform-list">
                  {desktopPlatforms.map((platform) => (
                    <li className="platform-row" key={platform.id}>
                      <span className="platform-icon" aria-hidden="true">
                        {platform.icon}
                      </span>
                      <div className="platform-copy">
                        <strong>{platform.label}</strong>
                        <span>{platform.meta}</span>
                      </div>
                      <SmartLink
                        href={platform.href}
                        className="btn btn-primary btn-sm platform-download"
                        fallbackMessage={platform.fallback}
                        aria-label={`Download Veda for ${platform.label}`}
                      >
                        <DownloadIcon size={15} aria-hidden="true" />
                        Download
                      </SmartLink>
                    </li>
                  ))}
                </ul>

                <details className="release-details">
                  <summary>
                    <span>All variants &amp; release notes</span>
                    <ChevronDown size={18} aria-hidden="true" className="release-chevron" />
                  </summary>
                  <div className="release-details-body">
                    <ul>
                      {desktopNotes.map((note) => (
                        <li key={note}>
                          <Check size={15} aria-hidden="true" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="release-compat">
                      <Smartphone size={15} aria-hidden="true" />
                      Pair the desktop app with Veda on your phone or TV — your library and
                      progress follow you automatically.
                    </p>
                  </div>
                </details>
              </article>
            </Reveal>
          </div>

          <Reveal className="download-trust" y={14}>
            <div className="download-trust-item">
              <ShieldCheck size={18} aria-hidden="true" />
              <span>Signed, stable builds</span>
            </div>
            <div className="download-trust-item">
              <Zap size={18} aria-hidden="true" />
              <span>Small, fast downloads</span>
            </div>
            <div className="download-trust-item">
              <RefreshCw size={18} aria-hidden="true" />
              <span>One release across every screen</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowDown, ArrowUpRight, Check, Download as DownloadIcon, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { PlatformGlyph } from "@/components/download/PlatformGlyph";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { siteConfig } from "@/config/site";
import {
  allVariants,
  downloadGroups,
  getDownloadOption,
  platformFacts,
  recommendedByOs,
  resolveDownloadHref,
  type DetectedPlatform,
  type DownloadOption,
} from "@/data/downloads";

const noopSubscribe = () => () => {};

function detectPlatform(): DetectedPlatform {
  if (typeof navigator === "undefined") return "other";
  const uaData = (
    navigator as Navigator & { userAgentData?: { platform?: string } }
  ).userAgentData;
  const platform = (uaData?.platform || navigator.platform || "").toLowerCase();
  const ua = (navigator.userAgent || "").toLowerCase();
  const combined = `${platform} ${ua}`;

  if (/android/.test(combined)) return "android";
  if (/iphone|ipad|ipod/.test(combined)) return "ios";
  if (/mac/.test(platform) && navigator.maxTouchPoints > 1) return "ios";
  if (/win/.test(combined)) return "windows";
  if (/mac/.test(combined)) return "macos";
  if (/cros/.test(combined)) return "other";
  if (/linux|x11/.test(combined)) return "linux";
  return "other";
}

const serverPlatform = (): DetectedPlatform => "other";

const detectedCopy: Record<DetectedPlatform, { label: string; blurb: string }> = {
  windows: {
    label: "Windows PC detected",
    blurb: "The native app adds keyboard shortcuts, picture-in-picture and background downloads.",
  },
  macos: {
    label: "Mac detected",
    blurb: "One universal app runs natively on Apple silicon and Intel — no Rosetta needed.",
  },
  linux: {
    label: "Linux detected",
    blurb: "Use the AppImage on any distro, or install the .deb / .rpm package.",
  },
  android: {
    label: "Android device detected",
    blurb: "One universal APK covers phones and tablets — the same build includes the TV layout.",
  },
  ios: {
    label: "iPhone or iPad detected",
    blurb: "There is no iOS app yet, so the Veda Web App is your best seat — it works in Safari with nothing to install.",
  },
  other: {
    label: "Veda for Web",
    blurb: "Open Veda right here in your browser — no install, no account, no waiting.",
  },
};

const ctaLabels: Record<string, string> = {
  "tv-cast": "Open Cast guide",
};

function ctaLabel(option: DownloadOption): string {
  if (ctaLabels[option.id]) return ctaLabels[option.id];
  if (/^(Download|Open|Get|Launch)\b/.test(option.label)) return option.label;
  return `Download ${option.label}`;
}

export function DownloadHub() {
  const platform = useSyncExternalStore(noopSubscribe, detectPlatform, serverPlatform);
  const recommendedId = recommendedByOs[platform];
  const recommended = getDownloadOption(recommendedId);
  const copy = detectedCopy[platform];

  return (
    <div className="dl-hub">
      {recommended && (
        <Reveal className="dl-recommend card" y={20}>
          <div className="dl-recommend-glow" aria-hidden="true" />
          <div className="dl-recommend-copy">
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Recommended for your device
            </span>
            <h2>{copy.label}</h2>
            <p>
              {recommended.detail}. {copy.blurb}
            </p>
            <div className="dl-recommend-meta">
              <span>
                <Check size={14} aria-hidden="true" />
                v{siteConfig.release.version} stable
              </span>
              <span aria-hidden="true">·</span>
              <span>{recommended.meta}</span>
              <span aria-hidden="true">·</span>
              <span>Free, no ads</span>
            </div>
          </div>

          <div className="dl-recommend-action">
            <SmartLink
              href={
                recommended.href
                  ? recommended.href
                  : resolveDownloadHref(recommended.linkKey ?? "webApp")
              }
              className="btn btn-primary btn-lg dl-recommend-btn"
              fallbackMessage={
                recommended.fallback ||
                "This build is being prepared and will be live here shortly."
              }
              aria-label={ctaLabel(recommended)}
            >
              {recommended.linkKey === "webApp" || recommended.icon === "globe" ? (
                <PlatformGlyph icon="globe" size={19} />
              ) : (
                <DownloadIcon size={19} aria-hidden="true" />
              )}
              {ctaLabel(recommended)}
            </SmartLink>
            <a href="#all-builds" className="dl-recommend-alt">
              Choose another platform
              <ArrowDown size={14} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      )}

      <Reveal className="dl-facts" y={14}>
        {platformFacts.map((fact) => (
          <div className="dl-fact" key={fact.label}>
            <span>{fact.label}</span>
            <strong>{fact.value}</strong>
          </div>
        ))}
      </Reveal>

      <div className="dl-groups" id="all-builds">
        {downloadGroups.map((group) => (
          <Reveal key={group.id} className={`card dl-group dl-group--${group.id}`} y={20}>
            <div className="dl-group-head">
              <span className="release-icon" aria-hidden="true">
                <PlatformGlyph icon={group.icon} size={24} />
              </span>
              <div>
                <span className="dl-group-eyebrow">{group.eyebrow}</span>
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </div>
            </div>

            <div className="dl-options">
              {group.options.map((option) => (
                <div className="dl-option" key={option.id}>
                  <span className="dl-option-icon" aria-hidden="true">
                    <PlatformGlyph icon={option.icon} size={20} />
                  </span>
                  <div className="dl-option-copy">
                    <div className="dl-option-title">
                      <strong>{option.label}</strong>
                      {option.badge ? <span className="dl-badge">{option.badge}</span> : null}
                    </div>
                    <span>{option.detail}</span>
                    <em>{option.meta}</em>
                  </div>
                  <SmartLink
                    href={
                      option.href
                        ? option.href
                        : resolveDownloadHref(option.linkKey ?? "webApp")
                    }
                    className={`btn btn-sm dl-option-btn ${
                      option.id === "android-apk" || option.id === "web-app"
                        ? "btn-primary"
                        : "btn-ghost"
                    }`}
                    fallbackMessage={
                      option.fallback ||
                      "This build is being prepared and will be live here shortly."
                    }
                    aria-label={`${ctaLabel(option)} — ${option.detail}`}
                  >
                    {option.href ? (
                      <ArrowUpRight size={15} aria-hidden="true" />
                    ) : (
                      <DownloadIcon size={15} aria-hidden="true" />
                    )}
                    {ctaLabel(option)}
                  </SmartLink>
                </div>
              ))}
            </div>

            <p className="dl-group-note">
              <ShieldCheck size={15} aria-hidden="true" />
              {group.note}
            </p>
          </Reveal>
        ))}
      </div>

      <Reveal className="card dl-variants" y={20}>
        <div className="dl-variants-head">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Every build
            </span>
            <h2>All builds &amp; variants</h2>
          </div>
          <span className="dl-variants-version">
            <span className="status-dot" aria-hidden="true" />
            v{siteConfig.release.version} · {siteConfig.release.label}
          </span>
        </div>

        <div className="dl-variant-scroll">
          <table className="dl-variant-table">
            <caption className="sr-only">
              Every Veda build with its platform, format and download link
            </caption>
            <thead>
              <tr>
                <th scope="col">Build</th>
                <th scope="col">Platform</th>
                <th scope="col">Format</th>
                <th scope="col">
                  <span className="sr-only">Download</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {allVariants.map((variant) => (
                <tr key={variant.build}>
                  <th scope="row">
                    <strong>{variant.build}</strong>
                    {variant.badge ? <span className="dl-badge">{variant.badge}</span> : null}
                  </th>
                  <td>{variant.platform}</td>
                  <td>{variant.format}</td>
                  <td className="dl-variant-action">
                    {variant.linkKey ? (
                      <SmartLink
                        href={resolveDownloadHref(variant.linkKey)}
                        className="btn btn-ghost btn-sm"
                        fallbackMessage={
                          variant.fallback ||
                          "This build is being prepared and will be live here shortly."
                        }
                        aria-label={`Download ${variant.build}`}
                      >
                        <DownloadIcon size={14} aria-hidden="true" />
                        {variant.linkKey === "webApp" ? "Open" : "Get"}
                      </SmartLink>
                    ) : (
                      <span className="dl-variant-soon">Not available yet</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="dl-variants-note">
          Looking for something older? Every previous release is listed on the{" "}
          <Link href="/changelog" className="text-link">
            changelog
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
          . Store listings and optional builds light up as soon as they are published.
        </p>
      </Reveal>
    </div>
  );
}

import { ArrowRight, Download, Globe, Play, Tv } from "lucide-react";
import Link from "next/link";
import { FaAndroid, FaApple, FaLinux, FaWindows } from "react-icons/fa";
import { HeroStage } from "@/components/hero/HeroStage";
import { siteConfig } from "@/config/site";

const platforms = [
  { label: "Android", icon: <FaAndroid aria-hidden="true" /> },
  { label: "Android TV", icon: <Tv size={14} aria-hidden="true" /> },
  { label: "Web", icon: <Globe size={14} aria-hidden="true" /> },
  { label: "Windows", icon: <FaWindows aria-hidden="true" /> },
  { label: "macOS", icon: <FaApple aria-hidden="true" /> },
  { label: "Linux", icon: <FaLinux aria-hidden="true" /> },
];

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-orb hero-orb--one" />
        <div className="hero-orb hero-orb--two" />
        <div className="hero-beam" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="hero-pill-wrap">
            <Link href="/changelog" className="hero-pill">
              <span className="hero-pill-dot" aria-hidden="true" />
              <span className="hero-pill-strong">Veda {siteConfig.release.version} is here</span>
              <span className="hero-pill-sep" aria-hidden="true" />
              <span className="hero-pill-muted">Read what&apos;s new</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-line">
              <span className="hero-line-inner">Every story.</span>
            </span>
            <span className="hero-line hero-line--accent">
              <span className="hero-line-inner">Every screen.</span>
            </span>
          </h1>

          <div className="hero-copy-row">
            <p className="hero-lead">
              Veda brings movies, series, live TV and your own library together
              in one fast, private and gorgeous streaming experience — on your
              phone, TV, desktop and browser.
            </p>

            <div className="hero-actions">
              <Link href="/web-app" className="btn btn-primary btn-lg">
                <Play size={17} fill="currentColor" aria-hidden="true" />
                Open Web App
              </Link>
              <Link href="/download" className="btn btn-ghost btn-lg">
                <Download size={18} aria-hidden="true" />
                Download Veda
              </Link>
            </div>
          </div>

          <p className="hero-platforms-note">
            Free to use, no ads.{" "}
            <Link href="/features" className="text-link hero-inline-link">
              Explore every feature
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </p>

          <div className="hero-platforms">
            <span className="hero-platforms-label">One app. Every screen.</span>
            <ul className="hero-platform-list" aria-label="Available platforms">
              {platforms.map((platform) => (
                <li key={platform.label} className="hero-platform">
                  {platform.icon}
                  <span>{platform.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <HeroStage />
      </div>
    </section>
  );
}

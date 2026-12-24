import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  Download,
  Globe,
} from "lucide-react";
import Link from "next/link";
import { DownloadHub } from "@/components/download/DownloadHub";
import { InstallGuides } from "@/components/download/InstallGuides";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import { downloadFaqs, requirements } from "@/data/downloads";

export const metadata: Metadata = {
  title: "Download Veda — Android, Android TV, desktop & web",
  description:
    "Download Veda for Android, Android TV, Windows, macOS or Linux, or open the Web App in your browser. Free, ad-free and the same release across every screen.",
  alternates: {
    canonical: "/download",
  },
  openGraph: {
    title: "Download Veda — Pick your screen, keep your library",
    description:
      "One free, private streaming app for Android, Android TV, Windows, macOS, Linux and the web.",
    url: "/download",
  },
};

const releaseFacts = [
  "Android 8.0+ universal APK — includes the TV layout",
  "Android TV, Google TV & Fire TV builds",
  "Windows x64 & ARM64 · macOS · Linux",
  "Web App runs in any modern browser",
];

const sideFacts = [
  "Installing over an older version keeps your library, list and progress",
  "Every build is free — no ads, no account, no premium tier",
  "Beta builds are optional and easy to leave at any time",
  "No iOS app yet — use the Web App in Safari on iPhone and iPad",
];

export default function DownloadPage() {
  return (
    <div className="page-shell dl-page">
      <div className="dl-page-hero">
        <PageHero
          eyebrow="Download"
          title={
            <>
              Pick your screen.{" "}
              <span className="grad-text">Keep your library.</span>
            </>
          }
          lead="The same calm, private Veda on your phone, TV, laptop and browser — one release train, identical features and zero install tricks. Choose a platform below or let the page detect the right build for you."
          crumbs={[{ label: "Download" }]}
          actions={
            <>
              <a href="#all-builds" className="btn btn-primary btn-lg">
                <Download size={18} aria-hidden="true" />
                Choose your build
              </a>
              <Link href="/web-app" className="btn btn-ghost btn-lg">
                <Globe size={17} aria-hidden="true" />
                Open the Web App
              </Link>
            </>
          }
          asideLabel="Current stable release"
          aside={
            <>
              <div className="page-hero-card-head">
                <span className="release-icon" aria-hidden="true">
                  <Download size={22} />
                </span>
                <div>
                  <strong>
                    Version {siteConfig.release.version}
                  </strong>
                  <span>
                    {siteConfig.release.label} · {siteConfig.release.released} ·{" "}
                    {siteConfig.release.size}
                  </span>
                </div>
              </div>
              <ul>
                {releaseFacts.map((fact) => (
                  <li key={fact}>
                    <Check size={15} aria-hidden="true" />
                    {fact}
                  </li>
                ))}
              </ul>
              <a href="#all-builds" className="btn btn-ghost btn-sm">
                See every build
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </>
          }
        />
      </div>

      <section className="section" aria-label="Choose your Veda download">
        <div className="container">
          <DownloadHub />
        </div>
      </section>

      <section
        className="section"
        id="install-guides"
        aria-labelledby="install-guides-title"
      >
        <div className="container">
          <div className="section-head section-head--split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Install walkthroughs
              </span>
              <h2 id="install-guides-title" className="section-title">
                From download to <span className="grad-text">first frame.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="section-head-aside">
              <p>
                Four short steps per platform, written for real phones, TVs and
                computers — including the prompts you will actually see and how to
                get past them.
              </p>
            </Reveal>
          </div>

          <InstallGuides />
        </div>
      </section>

      <section className="section" aria-labelledby="requirements-title">
        <div className="container dl-req-layout">
          <Reveal className="dl-req-intro">
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Before you install
            </span>
            <h2 id="requirements-title">
              What each platform <span className="grad-text">needs.</span>
            </h2>
            <p>
              Veda is light on purpose. If your device runs a modern browser or a
              supported OS, it will feel at home — no account, subscription or
              extra runtime required.
            </p>
            <div className="dl-req-list">
              {requirements.map((item) => (
                <div className="dl-req-row" key={item.platform}>
                  <strong>{item.platform}</strong>
                  <span>{item.detail}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="card dl-req-side" delay={0.08} y={20}>
            <h3>Not sure which file?</h3>
            <p>
              The recommended card at the top of this page detects your device and
              points to the right build. You can always install a different one —
              every download is the same full app.
            </p>
            <ul className="dl-req-side-list">
              {sideFacts.map((fact) => (
                <li key={fact}>
                  <Check size={14} aria-hidden="true" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
            <Link href="/guide/install-every-screen" className="btn btn-ghost btn-sm">
              Read the install chapter
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        className="section faq-section dl-faq-section"
        aria-labelledby="download-faq-title"
      >
        <div className="container faq-container">
          <div className="section-head section-head--center">
            <Reveal>
              <span className="eyebrow eyebrow--center">
                <span className="eyebrow-line" aria-hidden="true" />
                Download questions
                <span className="eyebrow-line" aria-hidden="true" />
              </span>
              <h2 id="download-faq-title" className="section-title">
                Good to know <span className="grad-text">before you tap.</span>
              </h2>
              <p className="section-lead">
                The honest answers about builds, updates, platforms and what stays
                free.
              </p>
            </Reveal>
          </div>

          <Reveal y={16}>
            <FaqAccordion items={downloadFaqs} idPrefix="download-faq" />
          </Reveal>

          <p className="faq-footnote">
            Still stuck? The{" "}
            <Link href="/guide/troubleshooting" className="text-link">
              troubleshooting chapter
            </Link>{" "}
            covers the usual snags, or{" "}
            <Link href="/community" className="text-link">
              ask the community
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="After you install"
        title="Bring your library home."
        text="The two-minute guide shows how to add folders, drives, sources and plugins — or cast from your phone to the TV in your living room."
        primary={{ href: "/guide", label: "Read the Veda Guide" }}
        secondary={{ href: "/cast", label: "See Cast to TV" }}
        icon={BookOpen}
      />
    </div>
  );
}

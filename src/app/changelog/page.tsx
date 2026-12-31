import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Download,
  History,
  Rocket,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { ChangelogFeed } from "@/components/guide/ChangelogFeed";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import {
  currentRelease,
  latestBeta,
  releaseCount,
  releases,
} from "@/data/releases";

export const metadata: Metadata = {
  title: "Changelog — Every Veda release, what changed and why",
  description:
    "Read every Veda release note: new features, playback improvements, casting upgrades, downloads, plugin support and bug fixes across Android, TV, desktop and web — mirrored from GitHub Releases.",
  alternates: {
    canonical: "/changelog",
  },
  openGraph: {
    title: "Veda Changelog — Every release and what changed",
    description:
      "Stable release notes and fixes from the Veda release train, mirrored from GitHub Releases.",
    url: "/changelog",
  },
};

const stableAnchor = `#v${currentRelease.version.replace(/\./g, "-")}`;

export default function ChangelogPage() {
  return (
    <div className="page-shell changelog-page">
      <PageHero
        eyebrow="Changelog"
        title={
          <>
            Every release.{" "}
            <span className="grad-text">Every detail in the open.</span>
          </>
        }
        lead="No mystery updates and no silent feature removals. Every Veda release is documented here — what was added, what got faster, what was fixed and what is still being worked on."
        crumbs={[{ label: "Changelog" }]}
        actions={
          <>
            <a href="#releases" className="btn btn-primary btn-lg">
              <History size={18} aria-hidden="true" />
              Browse releases
            </a>
            <Link href="/guide/beta-updates" className="btn btn-ghost btn-lg">
              <Sparkles size={18} aria-hidden="true" />
              How Beta updates work
            </Link>
          </>
        }
        asideLabel="Current release status"
        aside={
          <>
            <div className="page-hero-card-head">
              <span className="release-icon" aria-hidden="true">
                <Rocket size={22} />
              </span>
              <div>
                <strong>v{currentRelease.version}</strong>
                <span>{currentRelease.date} · Current stable</span>
              </div>
            </div>
            <ul>
              <li>
                <Check size={15} aria-hidden="true" />
                Current stable: v{currentRelease.version}
              </li>
              {latestBeta ? (
                <li>
                  <Check size={15} aria-hidden="true" />
                  Latest beta: v{latestBeta.version}
                </li>
              ) : null}
              <li>
                <Check size={15} aria-hidden="true" />
                {releaseCount} releases published on GitHub
              </li>
              <li>
                <Check size={15} aria-hidden="true" />
                Notes mirrored from GitHub Releases
              </li>
            </ul>
            <a href={stableAnchor} className="btn btn-ghost btn-sm">
              Read the {currentRelease.version} notes
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </>
        }
      />

      <section
        id="releases"
        className="section"
        aria-label="Veda release history"
      >
        <div className="container changelog-container">
          <ChangelogFeed releases={releases} />
        </div>
      </section>

      <section className="section" aria-labelledby="channels-title">
        <div className="container changelog-container">
          <div className="section-head section-head--split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Release channels
              </span>
              <h2 id="channels-title" className="section-title">
                Two channels. <span className="grad-text">One app.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="section-head-aside">
              <p>
                Stable is what most people should run. Beta is for testers who
                want to shape what ships next — and the two live side by side in
                the same app.
              </p>
            </Reveal>
          </div>

          <div className="changelog-channel-grid">
            <article className="card changelog-channel-card" data-channel="stable">
              <h3>
                <span className="changelog-channel" data-channel="stable">
                  Stable
                </span>
                Default channel
              </h3>
              <p>
                Tested on real phones, TVs and computers before it reaches you.
                Install over an older version and keep your library, My List and
                watch progress.
              </p>
              <Link href="/download" className="text-link">
                Download the stable build
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </article>

            <article className="card changelog-channel-card" data-channel="beta">
              <h3>
                <span className="changelog-channel" data-channel="beta">
                  Beta
                </span>
                Preview builds
              </h3>
              <p>
                Try upcoming features early and help catch issues before Stable.
                Beta updates arrive in the same app, and you can switch back to
                Stable at any time from Settings.
              </p>
              <Link href="/guide/beta-updates" className="text-link">
                How the Beta channel works
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Stay up to date"
        title="New releases. Same calm Veda."
        text="Install once and update in place — your library, My List and watch progress come with you."
        primary={{ href: "/download", label: "Download Veda" }}
        secondary={{ href: "/guide/beta-updates", label: "About Beta updates" }}
        icon={Download}
      />
    </div>
  );
}

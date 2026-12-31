import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Ban,
  Cast,
  Check,
  CirclePlay,
  Download,
  Globe,
  HardDriveDownload,
  HeartHandshake,
  Minus,
  MonitorPlay,
  Plug,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import type { FeatureId } from "@/data/content";
import { featureDetails } from "@/data/features";

export const metadata: Metadata = {
  title: "Features — Everything a modern cinema should be",
  description:
    "Explore every Veda feature: free streaming with no ads, local-first privacy, casting to any TV, custom plugins, offline downloads and an open community. Compare what works on every screen.",
  alternates: {
    canonical: "/features",
  },
};

const featureIcons: Record<FeatureId, LucideIcon> = {
  streaming: CirclePlay,
  privacy: ShieldCheck,
  cast: Cast,
  plugins: Plug,
  offline: HardDriveDownload,
  community: Users,
};

const promises = [
  "Free forever — every feature included",
  "No ads, no trackers, no ad IDs",
  "Local-first: works without an account",
  "Android, Android TV, web and desktop",
];

type MatrixCell = true | "partial" | false;

const platformColumns = ["Android & TV", "Web App", "Windows · macOS · Linux"];

const platformMatrix: {
  capability: string;
  detail: string;
  values: [MatrixCell, MatrixCell, MatrixCell];
}[] = [
  {
    capability: "4K HDR playback & instant resume",
    detail: "Adaptive quality that drops resolution before it ever drops playback.",
    values: [true, true, true],
  },
  {
    capability: "Cast to Google Cast & DLNA",
    detail: "Send titles to the big screen with audio and subtitles in your hand.",
    values: [true, true, true],
  },
  {
    capability: "Offline downloads",
    detail: "Original, High and Saver quality presets with automatic resume.",
    values: [true, "partial", true],
  },
  {
    capability: "Local folders, SMB & WebDAV",
    detail: "Direct playback from folders and drives on your own network.",
    values: [true, "partial", true],
  },
  {
    capability: "Custom plugin sources",
    detail: "Add trusted repositories or local plugins in a sandboxed runtime.",
    values: [true, true, true],
  },
  {
    capability: "Keyboard shortcuts & picture-in-picture",
    detail: "Made for mouse, remote, touch and keyboard alike.",
    values: [true, true, true],
  },
  {
    capability: "International audio & subtitles",
    detail: "Multi-track audio, external subtitle files, delay and styling.",
    values: [true, true, true],
  },
  {
    capability: "No account, no ads, no trackers",
    detail: "The same private-by-design promise on every platform.",
    values: [true, true, true],
  },
];

function MatrixMark({ value, label }: { value: MatrixCell; label: string }) {
  if (value === true) {
    return (
      <span className="matrix-mark matrix-mark--yes" role="img" aria-label={`${label}: yes`}>
        <Check size={15} aria-hidden="true" />
      </span>
    );
  }
  if (value === "partial") {
    return (
      <span className="matrix-mark matrix-mark--partial" role="img" aria-label={`${label}: limited`}>
        <Minus size={15} aria-hidden="true" />
      </span>
    );
  }
  return (
    <span className="matrix-mark matrix-mark--no" role="img" aria-label={`${label}: no`}>
      <Ban size={14} aria-hidden="true" />
    </span>
  );
}

const neverSee = [
  {
    icon: Ban,
    title: "No ads. Ever.",
    text: "No pre-rolls, no mid-rolls, no banner in the corner of your library. Veda has no advertising SDKs at all.",
  },
  {
    icon: Sparkles,
    title: "No paywalls or premium tier",
    text: "Casting, downloads, subtitles, plugins and the web app are all part of the same free app — nothing is held back.",
  },
  {
    icon: ShieldCheck,
    title: "No trackers or data selling",
    text: "Your library, watch history and watchlist stay on your device unless you decide to sync them.",
  },
  {
    icon: HeartHandshake,
    title: "No account maze",
    text: "Start watching without signing up. No email wall, no phone number, no profile you did not ask for.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="page-shell features-hub">
      <PageHero
        eyebrow="Why Veda"
        title={
          <>
            Everything a modern cinema <span className="grad-text">should be.</span>
          </>
        }
        lead="Six pillars, one calm app. Veda takes the best parts of a premium streaming service — beautiful browsing, instant playback, casting, downloads — and removes everything that gets in the way."
        crumbs={[{ label: "Features" }]}
        actions={
          <>
            <Link href="/web-app" className="btn btn-primary btn-lg">
              <Globe size={18} aria-hidden="true" />
              Try it in your browser
            </Link>
            <Link href="/download" className="btn btn-ghost btn-lg">
              <Download size={18} aria-hidden="true" />
              Download Veda
            </Link>
          </>
        }
        asideLabel="The Veda promise"
        aside={
          <>
            <div className="page-hero-card-head">
              <span className="release-icon" aria-hidden="true">
                <ShieldCheck size={22} />
              </span>
              <div>
                <strong>The Veda promise</strong>
                <span>
                  Version {siteConfig.release.version} · Every platform
                </span>
              </div>
            </div>
            <ul>
              {promises.map((promise) => (
                <li key={promise}>
                  <Check size={15} aria-hidden="true" />
                  {promise}
                </li>
              ))}
            </ul>
            <Link href="/features/streaming" className="btn btn-ghost btn-sm">
              Start with Free Streaming
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section className="section feature-hub-section" aria-labelledby="pillars-title">
        <div className="container">
          <div className="section-head section-head--split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                The six pillars
              </span>
              <h2 id="pillars-title" className="section-title">
                Pick a pillar. <span className="grad-text">Go deep.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="section-head-aside">
              <p>
                Every feature has its own page with the full story, what makes
                it different, how to use it in Veda and the small details worth
                knowing.
              </p>
            </Reveal>
          </div>

          <div className="pillar-grid">
            {featureDetails.map((detail, index) => {
              const Icon = featureIcons[detail.id];
              return (
                <Reveal key={detail.id} delay={(index % 3) * 0.05} y={20}>
                  <article className="card pillar-card" data-feature={detail.id}>
                    <div className="pillar-card-top">
                      <span className="feature-icon" aria-hidden="true">
                        <Icon size={23} strokeWidth={1.8} />
                      </span>
                      <span className="pillar-card-index" aria-hidden="true">
                        {detail.index}
                      </span>
                    </div>
                    <span className="pillar-card-kicker">{detail.kicker}</span>
                    <h3>{detail.title}</h3>
                    <p>{detail.summary}</p>
                    <ul className="pillar-card-points">
                      {detail.highlights.slice(0, 2).map((highlight) => (
                        <li key={highlight.title}>
                          <Check size={14} aria-hidden="true" />
                          <span>{highlight.title}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/features/${detail.id}`}
                      className="pillar-card-link"
                      aria-label={`Explore ${detail.title} in detail`}
                    >
                      Explore {detail.title}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section matrix-section" aria-labelledby="matrix-title">
        <div className="container">
          <div className="section-head section-head--split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Every screen, same Veda
              </span>
              <h2 id="matrix-title" className="section-title">
                One release. <span className="grad-text">Every platform.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="section-head-aside">
              <p>
                No stripped-back mobile cousin or forgotten TV app. Every
                platform is built from the same codebase and ships on the same
                release train.
              </p>
            </Reveal>
          </div>

          <Reveal className="matrix-scroll" y={16}>
            <div className="matrix-legend" aria-hidden="true">
              <span>
                <Check size={13} /> Available
              </span>
              <span>
                <Minus size={13} /> Limited
              </span>
            </div>
            <table className="matrix-table">
              <caption className="sr-only">
                Veda capabilities compared across Android and TV, the web app and
                desktop platforms
              </caption>
              <thead>
                <tr>
                  <th scope="col">Capability</th>
                  {platformColumns.map((column) => (
                    <th scope="col" key={column}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {platformMatrix.map((row) => (
                  <tr key={row.capability}>
                    <th scope="row">
                      <strong>{row.capability}</strong>
                      <span>{row.detail}</span>
                    </th>
                    {row.values.map((value, index) => (
                      <td key={`${row.capability}-${platformColumns[index]}`}>
                        <MatrixMark value={value} label={platformColumns[index]} />
                        <span className="sr-only">
                          {value === true ? "Available" : value === "partial" ? "Limited" : "Not available"}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="matrix-note">
              <MonitorPlay size={15} aria-hidden="true" />
              On the web app, local access depends on your browser&apos;s sandbox.
              Downloads in the web app are browser-managed; native apps keep full
              offline downloads and direct local-folder playback.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section never-section" aria-labelledby="never-title">
        <div className="container">
          <div className="section-head section-head--center">
            <Reveal>
              <span className="eyebrow eyebrow--center">
                <span className="eyebrow-line" aria-hidden="true" />
                The other list
                <span className="eyebrow-line" aria-hidden="true" />
              </span>
              <h2 id="never-title" className="section-title">
                What you will <span className="grad-text">never</span> see in Veda
              </h2>
              <p className="section-lead">
                Just as important as what we build is what we refuse to add.
              </p>
            </Reveal>
          </div>

          <div className="never-grid">
            {neverSee.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.05} y={18}>
                  <article className="card never-card">
                    <span className="never-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="See it for yourself"
        title="The fastest way to understand Veda is to press play."
        text="Open the interactive web app, or grab the build for your phone, TV or computer and bring your library home."
      />
    </div>
  );
}

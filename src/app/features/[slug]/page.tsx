import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Globe,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { FeatureVisual } from "@/components/art/FeatureVisual";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { featureDetails, getFeatureDetail } from "@/data/features";

type FeaturePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return featureDetails.map((feature) => ({ slug: feature.id }));
}

export async function generateMetadata({ params }: FeaturePageProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeatureDetail(slug);

  if (!feature) {
    return { title: "Feature not found" };
  }

  return {
    title: `${feature.title} — ${feature.kicker}`,
    description: feature.summary,
    alternates: {
      canonical: `/features/${feature.id}`,
    },
    openGraph: {
      title: `${feature.title} · Veda`,
      description: feature.summary,
      url: `/features/${feature.id}`,
    },
  };
}

export default async function FeatureDetailPage({ params }: FeaturePageProps) {
  const { slug } = await params;
  const feature = getFeatureDetail(slug);

  if (!feature) {
    notFound();
  }

  const relatedFeatures = feature.related
    .map((id) => getFeatureDetail(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const isCommunity = feature.id === "community";
  const isCast = feature.id === "cast";

  return (
    <div className="page-shell feature-detail-page" data-feature={feature.id}>
      <PageHero
        eyebrow={`${feature.index} · ${feature.kicker}`}
        title={
          <>
            {feature.title}
            <span className="accent-dot">.</span>
          </>
        }
        lead={feature.lead}
        crumbs={[
          { label: "Features", href: "/features" },
          { label: feature.title },
        ]}
        actions={
          <>
            <Link
              href={isCommunity ? "/community" : "/web-app"}
              className="btn btn-primary btn-lg"
            >
              {isCommunity ? (
                <>
                  <Sparkles size={18} aria-hidden="true" />
                  Join the community
                </>
              ) : (
                <>
                  <Globe size={18} aria-hidden="true" />
                  Try it in your browser
                </>
              )}
            </Link>
            <Link
              href={isCast ? "/cast" : isCommunity ? "/guide/report-bugs" : "/download"}
              className="btn btn-ghost btn-lg"
            >
              {isCast ? "See casting in action" : isCommunity ? "Report a bug properly" : "Download Veda"}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </>
        }
        asideLabel={`${feature.title} at a glance`}
        aside={
          <>
            <div className="feature-stat">
              <strong>{feature.stat.value}</strong>
              <span>{feature.stat.label}</span>
            </div>
            <ul>
              {feature.highlights.map((highlight) => (
                <li key={highlight.title}>
                  <Check size={15} aria-hidden="true" />
                  {highlight.title}
                </li>
              ))}
            </ul>
            <Link href={isCommunity ? "/community" : "/web-app"} className="btn btn-ghost btn-sm">
              {isCommunity ? "Meet the community" : "Open the Web App"}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section className="section feature-detail-overview" aria-labelledby="feature-idea-title">
        <div className="container detail-split">
          <Reveal className="detail-copy">
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              The idea
            </span>
            <h2 id="feature-idea-title">
              Built around one simple belief<span className="accent-dot">.</span>
            </h2>
            {feature.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal className="card feature-detail-visual" delay={0.08} y={22}>
            <div className="feature-detail-visual-head">
              <span>{feature.kicker}</span>
              <span className="feature-detail-visual-tag">{feature.index} / 06</span>
            </div>
            <FeatureVisual id={feature.id} />
            <p className="feature-detail-visual-note">
              Illustrative view of {feature.title.toLowerCase()} inside Veda.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section feature-highlights-section" aria-labelledby="feature-highlights-title">
        <div className="container">
          <div className="section-head section-head--split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                What makes it special
              </span>
              <h2 id="feature-highlights-title" className="section-title">
                Small details. <span className="grad-text">Big difference.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="section-head-aside">
              <p>
                Four thoughtful decisions behind {feature.title.toLowerCase()} —
                each one shaped by people who actually watch on phones, TVs and
                desktops every day.
              </p>
            </Reveal>
          </div>

          <div className="pillar-grid pillar-grid--four">
            {feature.highlights.map((highlight, index) => (
              <Reveal key={highlight.title} delay={index * 0.05} y={18}>
                <article className="card highlight-card">
                  <div className="highlight-card-top">
                    <span className="highlight-card-icon" aria-hidden="true">
                      <Sparkles size={17} />
                    </span>
                    <span className="highlight-card-num" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </div>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section feature-steps-section" aria-labelledby="feature-steps-title">
        <div className="container detail-split detail-split--steps">
          <Reveal className="detail-steps-copy">
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              In practice
            </span>
            <h2 id="feature-steps-title">
              How it works in Veda<span className="accent-dot">.</span>
            </h2>
            <p>
              Three short steps, no manual required. Everything below works the
              same way on your phone, TV, browser and computer — and you can
              change your mind at any time.
            </p>
            <div className="doc-tip">
              <span className="doc-tip-icon" aria-hidden="true">
                <Sparkles size={16} />
              </span>
              <div>
                <strong>Good to know</strong>
                <p>{feature.tip}</p>
              </div>
            </div>
            <div className="detail-guide-links">
              <Link href="/guide" className="text-link">
                Read the full guide
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link href="/guide/troubleshooting" className="text-link">
                Troubleshooting
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <ol className="detail-steps">
            {feature.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06} y={16}>
                <li className="card detail-step">
                  <span className="detail-step-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section feature-related-section" aria-labelledby="feature-related-title">
        <div className="container">
          <div className="section-head section-head--split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Keep exploring
              </span>
              <h2 id="feature-related-title" className="section-title">
                Works beautifully <span className="grad-text">with.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="section-head-aside">
              <p>
                Veda is at its best when the pillars come together. Here are the
                two features that pair most naturally with {feature.title}.
              </p>
            </Reveal>
          </div>

          <div className="related-features">
            {relatedFeatures.map((related) => (
              <Link
                key={related.id}
                href={`/features/${related.id}`}
                className="card related-feature"
                data-feature={related.id}
              >
                <span className="related-feature-icon" aria-hidden="true">
                  {related.index}
                </span>
                <div className="related-feature-copy">
                  <span className="related-feature-kicker">{related.kicker}</span>
                  <h3>{related.title}</h3>
                  <p>{related.summary}</p>
                </div>
                <span className="related-feature-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        title={
          isCommunity
            ? "Great software is a conversation. Join in."
            : `See ${feature.title.toLowerCase()} for yourself.`
        }
        text={
          isCommunity
            ? "Share a setup that works, answer a question, test a beta build or simply tell a friend who loves movies."
            : "No sign-up, no credit card and no ads. Open Veda in your browser or pick the build for your screen."
        }
        primary={
          isCommunity
            ? { href: "/community", label: "Visit the community" }
            : { href: "/download", label: "Download Veda" }
        }
        secondary={
          isCast
            ? { href: "/cast", label: "Explore Cast to TV" }
            : isCommunity
              ? { href: "/guide/report-bugs", label: "Report a bug" }
              : { href: "/web-app", label: "Open Web App" }
        }
        icon={isCommunity ? Sparkles : isCast ? Sparkles : Download}
      />
    </div>
  );
}

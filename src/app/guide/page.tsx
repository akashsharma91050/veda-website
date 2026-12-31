import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Bug,
  Check,
  Code2,
  Globe,
  LifeBuoy,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { GuideExplorer } from "@/components/guide/GuideExplorer";
import { guideCategoryIcons } from "@/components/guide/category-icons";
import { Reveal } from "@/components/ui/Reveal";
import {
  guideCategories,
  guideChapters,
  guideStats,
  type GuideCategoryId,
} from "@/data/guide";

export const metadata: Metadata = {
  title: "Veda Guide — Setup, sources, casting, plugins & fixes",
  description:
    "The plain-language Veda Guide: 15 chapters on installing Veda, adding sources and local folders, custom plugins, casting, downloads, subtitles, sync, privacy and troubleshooting.",
  alternates: {
    canonical: "/guide",
  },
  openGraph: {
    title: "Veda Guide — Every answer, written like a human wrote it",
    description:
      "15 focused chapters covering install, sources, plugins, casting, downloads, subtitles, privacy and fixes.",
    url: "/guide",
  },
};

const chaptersIn = (id: GuideCategoryId) =>
  guideChapters.filter((chapter) => chapter.category === id);

const guideHighlights = [
  "Plain language — no jargon walls",
  "Every chapter is its own dedicated page",
  "Step-by-step with copyable snippets",
  "Updated alongside every release",
];

const helpCards = [
  {
    icon: LifeBuoy,
    title: "Something is not working?",
    text: "Start with the troubleshooting chapter — most playback, casting and source snags have a two-minute fix.",
    href: "/guide/troubleshooting",
    linkLabel: "Open troubleshooting",
  },
  {
    icon: Bug,
    title: "Found a bug worth fixing?",
    text: "A clear reproduction plus one exported log helps more than ten comments. Here is how to capture both.",
    href: "/guide/report-bugs",
    linkLabel: "How to report a bug",
  },
  {
    icon: Code2,
    title: "Want to build a plugin?",
    text: "The plugin guide explains sources, permissions and the sandbox in plain language — with a working example.",
    href: "/guide/create-plugin",
    linkLabel: "Read the plugin guide",
  },
];

export default function GuidePage() {
  return (
    <div className="page-shell guide-hub">
      <PageHero
        eyebrow="Veda Guide"
        title={
          <>
            Every answer,{" "}
            <span className="grad-text">written like a human wrote it.</span>
          </>
        }
        lead="From your first install to DNS fixes and custom plugin sources — the Veda Guide explains how everything works in plain language, with real steps and the small details that usually get left out."
        crumbs={[{ label: "Guide" }]}
        actions={
          <>
            <a href="#chapters" className="btn btn-primary btn-lg">
              <BookOpen size={18} aria-hidden="true" />
              Browse {guideStats.chapters} chapters
            </a>
            <Link href="/community" className="btn btn-ghost btn-lg">
              <MessageCircle size={18} aria-hidden="true" />
              Ask the community
            </Link>
          </>
        }
        asideLabel="Inside the guide"
        aside={
          <>
            <div className="page-hero-card-head">
              <span className="release-icon" aria-hidden="true">
                <BookOpen size={22} />
              </span>
              <div>
                <strong>
                  {guideStats.chapters} chapters · {guideStats.categories}{" "}
                  categories
                </strong>
                <span>{guideStats.readTime}</span>
              </div>
            </div>
            <ul>
              {guideHighlights.map((item) => (
                <li key={item}>
                  <Check size={15} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/guide/getting-started" className="btn btn-ghost btn-sm">
              Start with Getting started
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section
        id="chapters"
        className="section guide-explorer-section"
        aria-label="Guide chapter directory"
      >
        <div className="container">
          <GuideExplorer />
        </div>
      </section>

      <section className="section" aria-labelledby="guide-categories-title">
        <div className="container">
          <div className="section-head section-head--split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Browse by topic
              </span>
              <h2 id="guide-categories-title" className="section-title">
                Six topics.{" "}
                <span className="grad-text">Every chapter mapped.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="section-head-aside">
              <p>
                Jump straight to the area you care about — or read the whole guide
                in order and go from first install to confident power user.
              </p>
            </Reveal>
          </div>

          <div className="guide-category-grid">
            {guideCategories.map((category, index) => {
              const Icon = guideCategoryIcons[category.id];
              const chapters = chaptersIn(category.id);
              return (
                <Reveal key={category.id} delay={(index % 3) * 0.05} y={18}>
                  <article className="card guide-category-card" data-category={category.id}>
                    <div className="guide-category-head">
                      <span className="guide-cat-icon" aria-hidden="true">
                        <Icon size={19} strokeWidth={1.9} />
                      </span>
                      <span className="guide-category-count">
                        {chapters.length}{" "}
                        {chapters.length === 1 ? "chapter" : "chapters"}
                      </span>
                    </div>
                    <h3>{category.label}</h3>
                    <p>{category.description}</p>
                    <div className="guide-category-links">
                      {chapters.map((chapter) => (
                        <Link
                          key={chapter.slug}
                          href={`/guide/${chapter.slug}`}
                          aria-label={`Chapter ${chapter.number}: ${chapter.title}`}
                        >
                          <span>{chapter.number}</span>
                          {chapter.title}
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="guide-help-title">
        <div className="container">
          <div className="section-head section-head--center">
            <Reveal>
              <span className="eyebrow eyebrow--center">
                <span className="eyebrow-line" aria-hidden="true" />
                Quick routes
                <span className="eyebrow-line" aria-hidden="true" />
              </span>
              <h2 id="guide-help-title" className="section-title">
                In a hurry?{" "}
                <span className="grad-text">Start with the fix.</span>
              </h2>
              <p className="section-lead">
                Three shortcuts to the chapters people open most — for when
                something broke, you found a bug or you are ready to build.
              </p>
            </Reveal>
          </div>

          <div className="guide-help-grid">
            {helpCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={index * 0.06} y={18}>
                  <article className="card guide-help-card">
                    <span className="guide-help-icon" aria-hidden="true">
                      <Icon size={19} strokeWidth={1.9} />
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                    <Link href={card.href} className="text-link">
                      {card.linkLabel}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Prefer to just try it?"
        title="The fastest guide is pressing play."
        text="Open the Web App for a zero-install tour, or download Veda and follow the two-minute Getting started chapter."
        primary={{ href: "/web-app", label: "Open the Web App" }}
        secondary={{ href: "/download", label: "Download Veda" }}
        icon={Globe}
      />
    </div>
  );
}

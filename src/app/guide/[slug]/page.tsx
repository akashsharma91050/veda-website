import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideBlocks } from "@/components/guide/GuideBlocks";
import { guideCategoryIcons } from "@/components/guide/category-icons";
import { CtaBand } from "@/components/sections/CtaBand";
import {
  getGuideCategory,
  getGuideChapter,
  guideChapters,
  guideStats,
  type GuideChapter,
} from "@/data/guide";

type GuideChapterPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guideChapters.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({
  params,
}: GuideChapterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getGuideChapter(slug);

  if (!chapter) {
    return { title: "Chapter not found" };
  }

  return {
    title: `${chapter.title} — ${chapter.kicker}`,
    description: chapter.summary,
    alternates: {
      canonical: `/guide/${chapter.slug}`,
    },
    openGraph: {
      title: `${chapter.title} · Veda Guide`,
      description: chapter.summary,
      url: `/guide/${chapter.slug}`,
    },
  };
}

export default async function GuideChapterPage({ params }: GuideChapterPageProps) {
  const { slug } = await params;
  const chapter = getGuideChapter(slug);

  if (!chapter) {
    notFound();
  }

  const category = getGuideCategory(chapter.category);
  const CategoryIcon = guideCategoryIcons[chapter.category];
  const chapterIndex = guideChapters.findIndex((item) => item.slug === chapter.slug);
  const previous = chapterIndex > 0 ? guideChapters[chapterIndex - 1] : undefined;
  const next =
    chapterIndex < guideChapters.length - 1
      ? guideChapters[chapterIndex + 1]
      : undefined;

  const related = chapter.related
    .map((relatedSlug) => getGuideChapter(relatedSlug))
    .filter((item): item is GuideChapter => Boolean(item));

  return (
    <div className="page-shell guide-chapter-page" data-category={chapter.category}>
      <div className="container guide-chapter-main">
        <div className="guide-layout">
          <aside className="guide-side" aria-label="Chapter contents">
            <div className="guide-side-card">
              <span className="guide-side-label">On this page</span>
              <nav className="guide-toc" aria-label="Chapter sections">
                {chapter.sections.map((section, index) => (
                  <a key={section.id} href={`#${section.id}`}>
                    <span className="guide-toc-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{section.heading}</span>
                  </a>
                ))}
              </nav>
            </div>

            <Link href="/guide" className="guide-side-back">
              <ArrowLeft size={14} aria-hidden="true" />
              All chapters
            </Link>

            <div className="guide-side-help">
              <strong>Stuck on a step?</strong>
              <p>
                If something here does not match what you see in Veda, tell us
                what happened and we will fix the guide for everyone.
              </p>
              <Link href="/community" className="text-link">
                Ask the community
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </aside>

          <div className="guide-chapter">
            <article className="card guide-chapter-card">
              <header className="guide-chapter-head">
                <div className="guide-chapter-top">
                  <span className="guide-chapter-cat">
                    <CategoryIcon size={13} aria-hidden="true" />
                    {category?.label ?? "Veda Guide"}
                  </span>
                  <span className="guide-chapter-num">
                    Chapter {chapter.number} of {guideStats.chapters}
                  </span>
                </div>
                <h1>
                  {chapter.title}
                  <span className="accent-dot">.</span>
                </h1>
                <p className="guide-chapter-kicker">{chapter.kicker}</p>
                <p className="guide-chapter-lead">{chapter.summary}</p>
                <div className="guide-chapter-meta">
                  <span className="guide-meta-item">
                    <Clock size={14} aria-hidden="true" />
                    {chapter.readTime}
                  </span>
                  <span className="guide-meta-item">
                    <CalendarDays size={14} aria-hidden="true" />
                    Updated {chapter.updated}
                  </span>
                  <span className="guide-meta-item">
                    <BookOpen size={14} aria-hidden="true" />
                    {chapter.sections.length} sections
                  </span>
                </div>
              </header>

              <div className="guide-chapter-intro">
                {chapter.intro.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>

              {chapter.sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="guide-section"
                >
                  <div className="guide-section-head">
                    <span className="guide-section-num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <h2>{section.heading}</h2>
                  </div>
                  <GuideBlocks blocks={section.blocks} />
                </section>
              ))}
            </article>

            <nav className="guide-pager" aria-label="Chapter navigation">
              {previous ? (
                <Link
                  href={`/guide/${previous.slug}`}
                  className="card guide-pager-link guide-pager-link--prev"
                  rel="prev"
                >
                  <span className="guide-pager-label">
                    <ArrowLeft size={13} aria-hidden="true" />
                    Previous chapter
                  </span>
                  <strong>{previous.title}</strong>
                </Link>
              ) : (
                <span className="guide-pager-spacer" aria-hidden="true" />
              )}

              {next ? (
                <Link
                  href={`/guide/${next.slug}`}
                  className="card guide-pager-link guide-pager-link--next"
                  rel="next"
                >
                  <span className="guide-pager-label">
                    Next chapter
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                  <strong>{next.title}</strong>
                </Link>
              ) : (
                <span className="guide-pager-spacer" aria-hidden="true" />
              )}
            </nav>

            {related.length > 0 ? (
              <section
                className="card guide-related-card"
                aria-labelledby="related-chapters-title"
              >
                <div className="guide-related-head">
                  <h2 id="related-chapters-title">Related chapters</h2>
                  <Link href="/guide" className="text-link">
                    All chapters
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
                <div className="guide-related-grid">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/guide/${item.slug}`}
                      className="guide-related-item"
                    >
                      <span className="guide-related-num" aria-hidden="true">
                        {item.number}
                      </span>
                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.kicker}</span>
                      </div>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </div>

      <CtaBand
        eyebrow="Read less, watch more"
        title="You have the steps. Now add your library."
        text="Download Veda for your phone, TV or computer, or open the Web App to try the whole thing in your browser first."
        primary={{ href: "/download", label: "Download Veda" }}
        secondary={{ href: "/web-app", label: "Open Web App" }}
        icon={BookOpen}
      />
    </div>
  );
}

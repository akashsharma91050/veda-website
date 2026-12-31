import { ArrowUpRight, ChevronRight, FileText, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { LegalDocument } from "@/data/legal";

type LegalPageProps = {
  document: LegalDocument;
  other: {
    href: string;
    eyebrow: string;
    label: string;
    description: string;
  };
};

/**
 * Shared reading layout for the Privacy Policy and Terms of Use pages.
 * Sticky contents on desktop, single column on mobile, plain semantic
 * sections with stable anchor ids.
 */
export function LegalPage({ document, other }: LegalPageProps) {
  return (
    <div
      className="page-shell legal-page"
      data-doc={document.eyebrow.toLowerCase().includes("privacy") ? "privacy" : "terms"}
    >
      <section className="page-hero legal-hero">
        <div className="page-hero-bg" aria-hidden="true" />
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">{document.eyebrow}</span>
          </nav>

          <div className="legal-hero-inner">
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              {document.eyebrow}
            </span>
            <h1>
              {document.title.split(" ").map((word, index) =>
                index === 0 ? (
                  <span key={`${word}-${index}`}>{word} </span>
                ) : index === document.title.split(" ").length - 1 ? (
                  <span key={`${word}-${index}`} className="grad-text">
                    {word}
                  </span>
                ) : (
                  <span key={`${word}-${index}`}>{word} </span>
                ),
              )}
            </h1>
            <p className="page-hero-lead">{document.intro}</p>
            <div className="legal-meta">
              <span className="legal-meta-pill">
                <ShieldCheck size={14} aria-hidden="true" />
                Plain-language policy
              </span>
              <span>Last updated {document.updated}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="legal-body" aria-label={`${document.eyebrow} sections`}>
        <div className="container legal-layout">
          <aside className="legal-side">
            <div className="legal-side-inner">
              <span className="docs-sidebar-title">On this page</span>
              <nav aria-label={`${document.eyebrow} contents`}>
                <ul className="legal-toc">
                  {document.sections.map((section, index) => (
                    <li key={section.title}>
                      <a href={`#section-${index + 1}`}>{section.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="legal-side-card">
                <span className="docs-sidebar-card-icon" aria-hidden="true">
                  <FileText size={18} />
                </span>
                <strong>{other.eyebrow}</strong>
                <p>{other.description}</p>
                <Link href={other.href} className="btn btn-ghost btn-sm">
                  {other.label}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>

          <div className="legal-content">
            <article className="card legal-card">
              {document.sections.map((section, index) => (
                <section
                  key={section.title}
                  id={`section-${index + 1}`}
                  className="legal-section"
                >
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                </section>
              ))}

              <div className="legal-foot">
                <p>
                  Still have a question about this {document.eyebrow.toLowerCase()}? We
                  would rather answer it early than have you guess.
                </p>
                <Link href="/#donate" className="text-link">
                  Reach the Veda team
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

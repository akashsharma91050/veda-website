import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";

export type Crumb = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  /** Trail after "Home" — the last item is marked as the current page. */
  crumbs: Crumb[];
  aside?: ReactNode;
  asideLabel?: string;
  actions?: ReactNode;
};

/**
 * Shared inner-page hero: breadcrumb trail, eyebrow, display title, lead and
 * an optional aside card. Keeps every sub-page visually part of the same home.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  aside,
  asideLabel,
  actions,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg" aria-hidden="true" />
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <Fragment key={`${crumb.label}-${index}`}>
                <ChevronRight size={13} aria-hidden="true" />
                {crumb.href && !isLast ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </Fragment>
            );
          })}
        </nav>

        <div className={`page-hero-grid ${aside ? "" : "page-hero-grid--single"}`}>
          <div className="page-hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              {eyebrow}
            </span>
            <h1>{title}</h1>
            <p className="page-hero-lead">{lead}</p>
            {actions ? <div className="page-hero-actions">{actions}</div> : null}
          </div>

          {aside ? (
            <aside className="card page-hero-card" aria-label={asideLabel}>
              {aside}
            </aside>
          ) : null}
        </div>
      </div>
    </section>
  );
}

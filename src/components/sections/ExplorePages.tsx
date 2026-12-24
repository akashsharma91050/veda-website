import {
  ArrowUpRight,
  Cast,
  Globe,
  History,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";

type ExploreCard = {
  href: string;
  icon: LucideIcon;
  accent: "coral" | "cyan" | "amber" | "violet";
  kicker: string;
  title: string;
  text: string;
  cta: string;
};

const pages: ExploreCard[] = [
  {
    href: "/web-app",
    icon: Globe,
    accent: "coral",
    kicker: "Nothing to install",
    title: "Veda Web App",
    text: "Browse, build your list, download and press play in your browser — right here on this site, free.",
    cta: "Open the web app",
  },
  {
    href: "/cast",
    icon: Cast,
    accent: "cyan",
    kicker: "Palm to living room",
    title: "Cast to your TV",
    text: "Google Cast, DLNA and the Veda Cast receiver for TV browsers — controls stay in your hand.",
    cta: "Explore casting",
  },
  {
    href: "/changelog",
    icon: History,
    accent: "amber",
    kicker: `v${siteConfig.release.version} · Stable`,
    title: "What's new",
    text: "Every release, every fix and every feature — written in plain language with nothing hidden.",
    cta: "Read the changelog",
  },
  {
    href: "/community",
    icon: Users,
    accent: "violet",
    kicker: "Built in the open",
    title: "Community",
    text: "Contributors, beta testers and plugin authors — plus simple ways to help Veda grow.",
    cta: "Meet the community",
  },
];

export function ExplorePages() {
  return (
    <section
      id="explore"
      className="section explore-section"
      aria-labelledby="explore-title"
    >
      <div className="container">
        <div className="section-head section-head--split">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              More of Veda
            </span>
            <h2 id="explore-title" className="section-title">
              Every corner has its <span className="grad-text">own page.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="section-head-aside">
            <p>
              No endless single-page scroll. Tap any card and a dedicated page
              opens with the full story, interactive demos and every detail.
            </p>
            <Link href="/features" className="text-link">
              See all six feature pages
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="explore-grid">
          {pages.map((page, index) => {
            const Icon = page.icon;
            return (
              <Reveal key={page.href} delay={index * 0.05} y={20}>
                <Link
                  href={page.href}
                  className={`card explore-card explore-card--${page.accent}`}
                >
                  <div className="explore-card-top">
                    <span className="explore-card-icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <span className="explore-card-index" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </div>
                  <span className="explore-card-kicker">{page.kicker}</span>
                  <h3>{page.title}</h3>
                  <p>{page.text}</p>
                  <span className="explore-card-cta">
                    {page.cta}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

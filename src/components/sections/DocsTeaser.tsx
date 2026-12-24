import {
  ArrowRight,
  AudioLines,
  BookOpen,
  Cast,
  MonitorPlay,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { quickFacts, quickSteps } from "@/data/content";
import { guideChapters } from "@/data/guide";

const factIcons: LucideIcon[] = [MonitorPlay, AudioLines, Cast, ShieldCheck];

export function DocsTeaser() {
  return (
    <section id="docs" className="section docs-teaser" aria-labelledby="docs-teaser-title">
      <div className="container">
        <div className="docs-grid">
          <Reveal className="card docs-guide">
            <div className="docs-guide-watermark" aria-hidden="true">
              <BookOpen size={230} strokeWidth={1.1} />
            </div>

            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Quick start
            </span>
            <h2 id="docs-teaser-title" className="docs-guide-title">
              Up and running in <span className="grad-text">three steps.</span>
            </h2>
            <p className="docs-guide-lead">
              No manuals thicker than your remote. Here is the whole
              getting-started story — the rest is just pressing play.
            </p>

            <ol className="quick-steps">
              {quickSteps.map((step, index) => (
                <li key={step.title} className="quick-step">
                  <span className="quick-step-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="docs-guide-actions">
              <Link href="/guide" className="btn btn-ghost">
                Read the full guide
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <span className="docs-guide-meta">
                {guideChapters.length} chapters · plain-language guide
              </span>
            </div>
          </Reveal>

          <div className="docs-facts">
            {quickFacts.map((fact, index) => {
              const Icon = factIcons[index] ?? ShieldCheck;
              return (
                <Reveal
                  key={fact.label}
                  className="card docs-fact"
                  delay={index * 0.05}
                  y={18}
                >
                  <span className="docs-fact-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <strong className="docs-fact-value">{fact.value}</strong>
                  <span className="docs-fact-label">{fact.label}</span>
                  <p>{fact.detail}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

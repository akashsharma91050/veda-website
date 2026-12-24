"use client";

import {
  ArrowUpRight,
  Cast,
  CirclePlay,
  HardDriveDownload,
  Plug,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { PointerEvent } from "react";
import { FeatureVisual } from "@/components/art/FeatureVisual";
import { Reveal } from "@/components/ui/Reveal";
import { features, type FeatureId } from "@/data/content";

const featureIcons: Record<FeatureId, LucideIcon> = {
  streaming: CirclePlay,
  privacy: ShieldCheck,
  cast: Cast,
  plugins: Plug,
  offline: HardDriveDownload,
  community: Users,
};

export function Features() {
  const handleSpotlight = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    node.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <section id="features" className="section features-section" aria-labelledby="features-title">
      <div className="container">
        <div className="section-head section-head--split">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Why Veda
            </span>
            <h2 id="features-title" className="section-title">
              Everything a modern cinema should be
              <span className="accent-dot">.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="section-head-aside">
            <p>
              Thoughtful from the first frame to the final credit. Veda strips
              away the noise of streaming and keeps only what makes watching
              feel special again.
            </p>
            <Link href="/features" className="text-link">
              Compare every feature
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = featureIcons[feature.id];
            return (
              <Reveal
                key={feature.id}
                className={`feature-card feature-card--${feature.size}`}
                delay={(index % 2) * 0.06}
              >
                <article
                  className="feature-card-inner"
                  data-feature={feature.id}
                  onPointerMove={handleSpotlight}
                >
                  <div className="feature-card-head">
                    <span className="feature-icon" aria-hidden="true">
                      <Icon size={24} strokeWidth={1.8} />
                    </span>
                    <span className="feature-index" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="feature-card-body">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>

                  <FeatureVisual id={feature.id} />

                  <Link
                    href={`/features/${feature.id}`}
                    className="feature-card-link"
                    aria-label={`Explore ${feature.title} in detail`}
                  >
                    Explore {feature.title}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

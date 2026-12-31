"use client";

import { Info } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { PlatformGlyph } from "@/components/download/PlatformGlyph";
import { CodeBlock } from "@/components/guide/CodeBlock";
import { installGuides } from "@/data/downloads";

/** Accessible tabbed install walkthroughs for every platform. */
export function InstallGuides() {
  const [activeId, setActiveId] = useState(installGuides[0].id);
  const active = installGuides.find((guide) => guide.id === activeId) ?? installGuides[0];

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const currentIndex = installGuides.findIndex((guide) => guide.id === activeId);
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = installGuides[(currentIndex + step + installGuides.length) % installGuides.length];
    setActiveId(next.id);
    const nextTab = event.currentTarget.querySelector<HTMLButtonElement>(`#install-tab-${next.id}`);
    nextTab?.focus();
  };

  return (
    <div className="install-guides">
      <div
        className="install-tabs"
        role="tablist"
        aria-label="Install guides by platform"
        onKeyDown={onTabKeyDown}
      >
        {installGuides.map((guide) => {
          const selected = guide.id === active.id;
          return (
            <button
              key={guide.id}
              type="button"
              role="tab"
              id={`install-tab-${guide.id}`}
              aria-selected={selected}
              aria-controls="install-panel"
              tabIndex={selected ? 0 : -1}
              className="install-tab"
              data-guide={guide.id}
              data-active={selected}
              onClick={() => setActiveId(guide.id)}
            >
              <PlatformGlyph icon={guide.icon} size={17} />
              {guide.title}
            </button>
          );
        })}
      </div>

      <article
        className="card install-panel"
        data-guide={active.id}
        id="install-panel"
        role="tabpanel"
        aria-labelledby={`install-tab-${active.id}`}
      >
        <div className="install-panel-head">
          <span className="release-icon" aria-hidden="true">
            <PlatformGlyph icon={active.icon} size={22} />
          </span>
          <div>
            <h3>{active.title}</h3>
            <p>Follow these steps once and Veda is ready for everyone who uses the device.</p>
          </div>
        </div>

        <ol className="doc-steps install-steps">
          {active.steps.map((step, index) => (
            <li key={step.title} className="doc-step">
              <span className="doc-step-num" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {active.code ? (
          <CodeBlock label={active.code.label} language="bash" lines={active.code.lines} />
        ) : null}

        {active.tip ? (
          <aside className="doc-tip">
            <span className="doc-tip-icon" aria-hidden="true">
              <Info size={16} />
            </span>
            <div>
              <strong>Good to know</strong>
              <p>{active.tip}</p>
            </div>
          </aside>
        ) : null}
      </article>
    </div>
  );
}

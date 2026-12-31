"use client";

import { ArrowUpRight, CalendarDays, Check } from "lucide-react";
import { useState } from "react";
import type { Release, ReleaseChannel } from "@/data/releases";

type ChannelFilter = "all" | ReleaseChannel;

/** Filterable release history for the Changelog page. */
export function ChangelogFeed({ releases }: { releases: Release[] }) {
  const [channel, setChannel] = useState<ChannelFilter>("all");

  const visible =
    channel === "all" ? releases : releases.filter((release) => release.channel === channel);

  return (
    <div className="changelog-feed">
      <div className="changelog-filter" role="group" aria-label="Filter releases by channel">
        {(["all", "stable", "beta"] as const).map((option) => {
          const count =
            option === "all"
              ? releases.length
              : releases.filter((release) => release.channel === option).length;
          return (
            <button
              key={option}
              type="button"
              className="filter-chip"
              data-channel={option}
              data-active={channel === option}
              aria-pressed={channel === option}
              onClick={() => setChannel(option)}
            >
              {option === "all" ? "All releases" : option === "stable" ? "Stable" : "Beta & pre-releases"}
              <span>{count}</span>
            </button>
          );
        })}
      </div>

      <ol className="changelog-list">
        {visible.length === 0 ? (
          <li className="card changelog-empty">
            <strong>No Beta releases published yet</strong>
            <span>
              Every release published on GitHub so far is Stable. The channel
              cards below explain how Beta previews work when they open.
            </span>
          </li>
        ) : null}
        {visible.map((release) => (
          <li
            key={release.version}
            id={`v${release.version.replace(/\./g, "-")}`}
            className="card changelog-release"
            data-channel={release.channel}
          >
            <header className="changelog-release-head">
              <div className="changelog-version">
                <span className="changelog-channel" data-channel={release.channel}>
                  {release.channel === "stable" ? "Stable" : "Beta"}
                </span>
                <h2>v{release.version}</h2>
              </div>
              <div className="changelog-release-meta">
                <span className="changelog-date">
                  <CalendarDays size={14} aria-hidden="true" />
                  <time dateTime={release.isoDate}>{release.date}</time>
                </span>
                <a
                  className="changelog-source-link"
                  href={release.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub release
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </header>

            <p className="changelog-release-title">{release.title}</p>
            <p className="changelog-release-summary">{release.summary}</p>

            <div className="changelog-sections">
              {release.sections.map((section) => (
                <div className="changelog-section" key={section.label}>
                  <h3>{section.label}</h3>
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>
                        <Check size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

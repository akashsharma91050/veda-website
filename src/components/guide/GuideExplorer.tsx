"use client";

import { ArrowRight, BookOpen, Clock, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  getGuideCategory,
  guideCategories,
  guideChapters,
  type GuideCategoryId,
} from "@/data/guide";

type CategoryFilter = GuideCategoryId | "all";

/** Searchable, filterable chapter directory for the Veda Guide home page. */
export function GuideExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return guideChapters.filter((chapter) => {
      if (category !== "all" && chapter.category !== category) return false;
      if (!needle) return true;
      const haystack = [
        chapter.title,
        chapter.summary,
        chapter.kicker,
        getGuideCategory(chapter.category)?.label ?? "",
        chapter.sections.map((section) => section.heading).join(" "),
        chapter.sections
          .map((section) =>
            section.blocks
              .map((block) => {
                if (block.type === "tip") return `${block.label} ${block.text}`;
                if (block.type === "paragraphs") return block.paragraphs.join(" ");
                if (block.type === "bullets") return block.items.join(" ");
                if (block.type === "steps" || block.type === "options") {
                  return block.items.map((item) => `${item.title} ${item.text}`).join(" ");
                }
                return "";
              })
              .join(" "),
          )
          .join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [query, category]);

  const activeCategory = category === "all" ? null : getGuideCategory(category);

  return (
    <div className="guide-explorer">
      <div className="card guide-toolbar">
        <label className="guide-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search the Veda Guide</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search chapters — casting, plugins, subtitles, DNS…"
            autoComplete="off"
          />
          {query ? (
            <button
              type="button"
              className="guide-search-clear"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <X size={15} aria-hidden="true" />
            </button>
          ) : null}
        </label>

        <div className="guide-filters" role="group" aria-label="Filter chapters by topic">
          <button
            type="button"
            className="filter-chip"
            data-active={category === "all"}
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
          >
            All chapters
            <span>{guideChapters.length}</span>
          </button>
          {guideCategories.map((item) => {
            const count = guideChapters.filter((chapter) => chapter.category === item.id).length;
            return (
              <button
                key={item.id}
                type="button"
                className="filter-chip"
                data-category={item.id}
                data-active={category === item.id}
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
                title={item.description}
              >
                {item.label}
                <span>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="guide-results-bar">
        <p role="status">
          Showing <strong>{filtered.length}</strong> of {guideChapters.length} chapters
          {activeCategory ? ` in ${activeCategory.label}` : ""}
          {query.trim() ? ` matching “${query.trim()}”` : ""}
        </p>
        {activeCategory ? <span className="guide-results-desc">{activeCategory.description}</span> : null}
      </div>

      {filtered.length > 0 ? (
        <div className="guide-grid">
          {filtered.map((chapter) => {
            const chapterCategory = getGuideCategory(chapter.category);
            return (
              <Link
                key={chapter.slug}
                href={`/guide/${chapter.slug}`}
                className="card guide-card"
                data-category={chapter.category}
              >
                <div className="guide-card-top">
                  <span className="guide-card-num" aria-hidden="true">
                    {chapter.number}
                  </span>
                  <span className="guide-card-cat">{chapterCategory?.label}</span>
                </div>
                <h3>{chapter.title}</h3>
                <span className="guide-card-kicker">{chapter.kicker}</span>
                <p>{chapter.summary}</p>
                <div className="guide-card-foot">
                  <span className="guide-card-time">
                    <Clock size={13} aria-hidden="true" />
                    {chapter.readTime}
                  </span>
                  <span className="guide-card-cta">
                    Read chapter
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="card guide-empty">
          <span className="guide-empty-icon" aria-hidden="true">
            <BookOpen size={24} />
          </span>
          <h3>No chapters match that search</h3>
          <p>
            Try a shorter word like “cast”, “download”, “plugin”, “subtitle” or
            “DNS”. Every chapter is also listed in the full guide.
          </p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
          >
            Show all chapters
          </button>
        </div>
      )}
    </div>
  );
}

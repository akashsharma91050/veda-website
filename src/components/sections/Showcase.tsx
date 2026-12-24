"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Info, Play } from "lucide-react";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { PosterCover } from "@/components/art/PosterArt";
import { useToast } from "@/components/layout/Toast";
import { ShowModal } from "@/components/sections/ShowModal";
import { Reveal } from "@/components/ui/Reveal";
import {
  catalogFilters,
  catalogTitles,
  type CatalogFilter,
  type CatalogTitle,
} from "@/data/content";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const WATCHLIST_KEY = "veda:preview-watchlist";
const EASE_SOFT = [0.16, 1, 0.3, 1] as const;

/* Small external store for the preview watchlist (persisted in localStorage,
   kept in sync across tabs, and safely empty during server rendering). */
const EMPTY_WATCHLIST: string[] = [];
let watchlistSnapshot: string[] = EMPTY_WATCHLIST;
let watchlistRaw: string | null = null;
const watchlistListeners = new Set<() => void>();

function readWatchlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WATCHLIST_KEY);
    if (raw === watchlistRaw) return watchlistSnapshot;
    watchlistRaw = raw;
    if (!raw) {
      watchlistSnapshot = EMPTY_WATCHLIST;
      return watchlistSnapshot;
    }
    const parsed: unknown = JSON.parse(raw);
    watchlistSnapshot = Array.isArray(parsed)
      ? Array.from(new Set(parsed.filter((id): id is string => typeof id === "string")))
      : EMPTY_WATCHLIST;
  } catch {
    /* localStorage can be unavailable in private mode — keep what is in memory */
  }
  return watchlistSnapshot;
}

function subscribeWatchlist(onChange: () => void) {
  watchlistListeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === WATCHLIST_KEY) onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    watchlistListeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function writeWatchlist(next: string[]) {
  watchlistSnapshot = next;
  watchlistRaw = JSON.stringify(next);
  try {
    window.localStorage.setItem(WATCHLIST_KEY, watchlistRaw);
  } catch {
    /* ignore storage failures — the list still works for this visit */
  }
  for (const listener of watchlistListeners) listener();
}

export function Showcase() {
  const reduceMotion = useSafeReducedMotion();
  const { notify } = useToast();
  const [filter, setFilter] = useState<CatalogFilter>("All");
  const [selected, setSelected] = useState<CatalogTitle | null>(null);
  const savedIds = useSyncExternalStore(
    subscribeWatchlist,
    readWatchlist,
    () => EMPTY_WATCHLIST,
  );

  const counts = useMemo(() => {
    const map = new Map<CatalogFilter, number>();
    for (const option of catalogFilters) {
      map.set(
        option,
        option === "All"
          ? catalogTitles.length
          : catalogTitles.filter((title) => title.genres.includes(option)).length,
      );
    }
    return map;
  }, []);

  const visibleTitles = useMemo(
    () =>
      filter === "All"
        ? catalogTitles
        : catalogTitles.filter((title) => title.genres.includes(filter)),
    [filter],
  );

  const closeModal = useCallback(() => setSelected(null), []);

  const toggleSaved = (item: CatalogTitle) => {
    const wasSaved = savedIds.includes(item.id);
    const next = wasSaved
      ? savedIds.filter((id) => id !== item.id)
      : [...savedIds, item.id];
    writeWatchlist(next);
    notify(
      wasSaved ? `Removed ${item.title} from My List` : `Added ${item.title} to My List`,
      wasSaved ? "default" : "success",
    );
  };

  const selectedIsSaved = selected ? savedIds.includes(selected.id) : false;

  return (
    <section
      id="experience"
      className="section showcase-section"
      aria-labelledby="experience-title"
    >
      <div className="showcase-glow" aria-hidden="true" />
      <div className="container showcase-inner">
        <div className="section-head section-head--split">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Inside Veda
            </span>
            <h2 id="experience-title" className="section-title">
              One home screen.
              <br />
              <span className="grad-text">Every mood.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="section-head-aside">
            <p>
              No more hopping between five apps to find something worth
              watching. Veda learns your taste, keeps your list in sync and
              makes browsing feel like part of the fun.
            </p>
            <span className="showcase-note">
              <Info size={14} aria-hidden="true" />
              Illustrative interface preview · original sample titles
            </span>
          </Reveal>
        </div>

        <Reveal className="catalog-toolbar" y={16}>
          <div
            className="catalog-filters"
            role="group"
            aria-label="Filter preview titles by genre"
          >
            {catalogFilters.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  className="catalog-filter"
                  data-active={active}
                  aria-pressed={active}
                  onClick={() => setFilter(option)}
                >
                  {active && (
                    <motion.span
                      layoutId="catalog-filter-pill"
                      className="catalog-filter-bg"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 430, damping: 34, mass: 0.7 }
                      }
                    />
                  )}
                  <span className="catalog-filter-label">{option}</span>
                  <span className="catalog-filter-count" aria-hidden="true">
                    {counts.get(option) ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="catalog-status" aria-live="polite">
            {filter === "All" ? "Everything" : filter} · {visibleTitles.length}{" "}
            {visibleTitles.length === 1 ? "title" : "titles"}
          </p>
        </Reveal>

        <motion.div layout className="catalog-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleTitles.map((item, index) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <motion.article
                  layout
                  key={item.id}
                  className="catalog-card"
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.42,
                    ease: EASE_SOFT,
                    delay: reduceMotion ? 0 : Math.min(index * 0.035, 0.2),
                  }}
                >
                  <button
                    type="button"
                    className="catalog-card-trigger"
                    onClick={() => setSelected(item)}
                    aria-label={`Open details for ${item.title}`}
                  >
                    <PosterCover item={item} />
                    <span className="catalog-card-hover" aria-hidden="true">
                      <span className="catalog-card-hover-btn">
                        <Play size={15} fill="currentColor" />
                        Quick look
                      </span>
                    </span>
                    {isSaved && (
                      <span className="catalog-saved-dot" title="In My List">
                        <Check size={12} aria-hidden="true" />
                        <span className="sr-only">In My List</span>
                      </span>
                    )}
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal className="catalog-footnote" y={14}>
          <p className="catalog-footnote-hint">
            Tap any poster for details, or press play to load it into the cinema
            preview above.
          </p>
          <div className="catalog-footnote-right">
            {savedIds.length > 0 && (
              <span className="catalog-list-count">
                <Check size={13} aria-hidden="true" />
                {savedIds.length} in My List
              </span>
            )}
            <a href="#home" className="text-link">
              Back to cinema preview
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {selected && (
          <ShowModal
            key={selected.id}
            item={selected}
            saved={selectedIsSaved}
            onToggleSaved={() => toggleSaved(selected)}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Check, Plus, Play, Star, X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { PosterCover } from "@/components/art/PosterArt";
import { useToast } from "@/components/layout/Toast";
import type { CatalogTitle } from "@/data/content";
import { VEDA_PLAY_EVENT, type PlayPreviewDetail } from "@/lib/events";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

type ShowModalProps = {
  item: CatalogTitle;
  saved: boolean;
  onToggleSaved: () => void;
  onClose: () => void;
};

export function ShowModal({ item, saved, onToggleSaved, onClose }: ShowModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useSafeReducedMotion();
  const { notify } = useToast();

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose]);

  const handleCardKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") onClose();
  };

  const playPreview = () => {
    onClose();
    window.dispatchEvent(
      new CustomEvent<PlayPreviewDetail>(VEDA_PLAY_EVENT, { detail: { id: item.id } }),
    );
    window.requestAnimationFrame(() => {
      document.getElementById("home")?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });
    notify(`Now playing ${item.title} in the cinema preview`, "success");
  };

  return (
    <motion.div
      className="show-modal-layer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
    >
      <div className="show-modal-backdrop" aria-hidden="true" onClick={onClose} />

      <motion.div
        ref={dialogRef}
        className="show-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`show-title-${item.id}`}
        tabIndex={-1}
        onKeyDown={handleCardKeyDown}
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 330, damping: 33, mass: 0.85 }
        }
      >
        <button
          ref={closeRef}
          type="button"
          className="show-modal-close"
          onClick={onClose}
          aria-label="Close title details"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="show-modal-art">
          <PosterCover item={item} />
        </div>

        <div className="show-modal-body">
          <span className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            {item.badge}
          </span>
          <h3 id={`show-title-${item.id}`} className="show-modal-title">
            {item.title}
          </h3>
          <p className="show-modal-tagline">{item.tagline}</p>

          <div className="show-modal-meta">
            <span className="show-modal-rating">
              <Star size={13} fill="currentColor" aria-hidden="true" />
              {item.rating}
            </span>
            <span>{item.year}</span>
            <span>{item.duration}</span>
            <span>{item.maturity}</span>
            <span className="show-modal-quality">{item.quality}</span>
          </div>

          <p className="show-modal-synopsis">{item.synopsis}</p>

          <dl className="show-modal-facts">
            <div>
              <dt>Directed by</dt>
              <dd>{item.creator}</dd>
            </div>
            <div>
              <dt>Audio</dt>
              <dd>{item.audio}</dd>
            </div>
            <div>
              <dt>Genres</dt>
              <dd>{item.genres.join(" · ")}</dd>
            </div>
          </dl>

          <div className="show-modal-actions">
            <button type="button" className="btn btn-primary" onClick={playPreview}>
              <Play size={17} fill="currentColor" aria-hidden="true" />
              Play preview
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onToggleSaved}
              aria-pressed={saved}
            >
              {saved ? (
                <Check size={17} aria-hidden="true" />
              ) : (
                <Plus size={17} aria-hidden="true" />
              )}
              {saved ? "In My List" : "My List"}
            </button>
          </div>

          <p className="show-modal-note">
            Original sample title for the interface preview. Pressing play loads it
            into the cinema preview at the top of this page.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

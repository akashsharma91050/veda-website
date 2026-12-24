"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

export type FaqEntry = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: readonly FaqEntry[];
  /** Unique prefix so multiple accordions can coexist on one page. */
  idPrefix: string;
  defaultOpen?: number | null;
};

/**
 * Accessible, animated FAQ list. Reuses the home FAQ styling so every page
 * shares the same calm open/close motion.
 */
export function FaqAccordion({ items, idPrefix, defaultOpen = 0 }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);

  return (
    <div className="faq-list">
      {items.map((faq, index) => {
        const open = openIndex === index;
        const buttonId = `${idPrefix}-button-${index}`;
        const panelId = `${idPrefix}-panel-${index}`;
        return (
          <div className="faq-item" data-open={open} key={faq.question}>
            <h3 className="faq-heading">
              <button
                type="button"
                className="faq-question"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span className="faq-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="faq-question-text">{faq.question}</span>
                <span className="faq-toggle" aria-hidden="true">
                  <Plus size={18} />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="faq-answer">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

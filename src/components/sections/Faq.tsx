"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/data/content";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section faq-section" aria-labelledby="faq-title">
      <div className="container faq-container">
        <div className="section-head section-head--center">
          <Reveal>
            <span className="eyebrow eyebrow--center">
              <span className="eyebrow-line" aria-hidden="true" />
              Good to know
              <span className="eyebrow-line" aria-hidden="true" />
            </span>
            <h2 id="faq-title" className="section-title">
              Frequently Asked Questions
            </h2>
            <p className="section-lead">
              Short, honest answers to the things people ask us most. Everything
              else is one message away.
            </p>
          </Reveal>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <Reveal key={faq.question} y={14} delay={Math.min(index * 0.03, 0.15)}>
                <div className="faq-item" data-open={open}>
                  <h3 className="faq-heading">
                    <button
                      type="button"
                      className="faq-question"
                      id={`faq-button-${index}`}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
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
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-button-${index}`}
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
              </Reveal>
            );
          })}
        </div>

        <Reveal className="faq-footnote" y={14}>
          <p>
            Still curious? Read the{" "}
            <Link href="/guide" className="text-link">
              Veda Guide
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>{" "}
            or say hello in the{" "}
            <Link href="/community" className="text-link">
              community
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}

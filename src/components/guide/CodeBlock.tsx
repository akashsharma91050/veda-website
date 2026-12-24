"use client";

import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";
import { useToast } from "@/components/layout/Toast";

type CodeBlockProps = {
  label?: string;
  language?: string;
  caption?: string;
  lines: string[];
};

/** Copy-friendly code snippet used by guide chapters and install walkthroughs. */
export function CodeBlock({ label, language = "text", caption, lines }: CodeBlockProps) {
  const { notify } = useToast();
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | null>(null);
  const text = lines.join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      notify("Copied to clipboard", "success");
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      notify("Couldn't copy automatically — select the code and copy it manually.");
    }
  };

  return (
    <figure className="guide-code">
      <figcaption className="guide-code-head">
        <span className="guide-code-label">{label ?? "Snippet"}</span>
        <span className="guide-code-lang">{language}</span>
        <button
          type="button"
          className="guide-code-copy"
          onClick={copy}
          aria-label={`Copy ${label ?? "code"} to clipboard`}
        >
          {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <pre tabIndex={0}>
        <code>
          {lines.map((line, index) => (
            <span className="guide-code-line" key={index}>
              {line || " "}
            </span>
          ))}
        </code>
      </pre>
      {caption ? <p className="guide-code-caption">{caption}</p> : null}
    </figure>
  );
}

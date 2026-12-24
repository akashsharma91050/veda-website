"use client";

import { Check, Copy, RefreshCw, Tv } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/components/layout/Toast";

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomCode(): string {
  let out = "";
  for (let index = 0; index < 4; index += 1) {
    out += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return out;
}

/**
 * Illustrative Veda Cast receiver pairing screen. The code can be copied or
 * refreshed so it doubles as a real QR/code shortcut preview for the TV UI.
 */
export function ReceiverPairing() {
  const { notify } = useToast();
  const [code, setCode] = useState("4K7Q");
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const regenerate = () => {
    let next = randomCode();
    while (next === code) next = randomCode();
    setCode(next);
    setCopied(false);
    notify(`New pairing code ready: VEDA-${next}`, "success");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`VEDA-${code}`);
      setCopied(true);
      notify("Pairing code copied", "success");
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      notify("Couldn't copy automatically — select the code and copy it manually.");
    }
  };

  return (
    <div className="cast-receiver-mock cast-receiver-mock--interactive">
      <span className="cast-receiver-mock-label">
        <Tv size={14} aria-hidden="true" />
        Veda Cast receiver
      </span>
      <strong className="cast-receiver-mock-code" aria-live="polite">
        VEDA-{code}
      </strong>
      <p className="cast-receiver-mock-hint">
        Open this page in your TV&apos;s browser, then enter this code from Veda
        on your phone. This preview lets you copy or refresh the code.
      </p>
      <div className="cast-receiver-mock-actions">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={copy}
          aria-label={`Copy pairing code VEDA-${code}`}
        >
          {copied ? (
            <Check size={15} aria-hidden="true" />
          ) : (
            <Copy size={15} aria-hidden="true" />
          )}
          {copied ? "Copied" : "Copy code"}
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={regenerate}
        >
          <RefreshCw size={15} aria-hidden="true" />
          New code
        </button>
      </div>
    </div>
  );
}

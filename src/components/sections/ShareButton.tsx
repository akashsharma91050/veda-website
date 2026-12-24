"use client";

import { Check, Share2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/layout/Toast";
import { siteConfig } from "@/config/site";

/** Uses the native share sheet where available and falls back to copying the URL. */
export function ShareButton() {
  const { notify } = useToast();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/`;
    const payload = {
      title: `${siteConfig.name} — ${siteConfig.tagline}`,
      text: siteConfig.shortDescription,
      url,
    };

    try {
      if (typeof navigator.share === "function") {
        await navigator.share(payload);
        notify("Thanks for sharing Veda!", "success");
        return;
      }

      await navigator.clipboard.writeText(url);
      setCopied(true);
      notify("Link copied — go spread the story.", "success");
      window.setTimeout(() => setCopied(false), 2600);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      notify("Couldn't copy automatically — you can copy the address from your browser bar.");
    }
  };

  return (
    <button type="button" className="btn btn-ghost btn-lg" onClick={handleShare}>
      {copied ? (
        <Check size={18} aria-hidden="true" />
      ) : (
        <Share2 size={18} aria-hidden="true" />
      )}
      {copied ? "Link copied" : "Share Veda"}
    </button>
  );
}

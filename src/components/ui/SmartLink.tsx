"use client";

import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { useToast } from "@/components/layout/Toast";

type SmartLinkProps = {
  /** Real destination. When empty, the button gracefully explains that it is coming soon. */
  href?: string;
  children: ReactNode;
  className?: string;
  /** Message shown when no destination is configured yet. */
  fallbackMessage?: string;
  "aria-label"?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  download?: boolean;
};

const isExternalUrl = (value: string) => /^(https?:)?\/\//.test(value);
const isHashOrFile = (value: string) => value.startsWith("#") || value.startsWith("/") || value.startsWith("mailto:") || value.startsWith("tel:");
/** Route handlers (downloads, redirects) need a real navigation, not a client-side page transition. */
const isApiRoute = (value: string) => value.startsWith("/api/");

/**
 * One button for every call-to-action on the site.
 * If a URL exists, it behaves like a real link. If not, it stays interactive
 * and gives a friendly toast instead of silently doing nothing.
 */
export function SmartLink({
  href,
  children,
  className = "",
  fallbackMessage = "This is rolling out very soon. Stay tuned!",
  onClick,
  download,
  ...rest
}: SmartLinkProps) {
  const { notify } = useToast();
  const cleanHref = (href ?? "").trim();

  if (cleanHref) {
    if (isExternalUrl(cleanHref)) {
      return (
        <a
          href={cleanHref}
          className={className}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={rest["aria-label"]}
          onClick={onClick}
        >
          {children}
        </a>
      );
    }

    if (isHashOrFile(cleanHref) && !isApiRoute(cleanHref)) {
      return (
        <Link
          href={cleanHref}
          className={className}
          aria-label={rest["aria-label"]}
          onClick={onClick}
          download={download ? "" : undefined}
        >
          {children}
        </Link>
      );
    }

    return (
      <a href={cleanHref} className={className} aria-label={rest["aria-label"]} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      data-pending="true"
      aria-label={rest["aria-label"]}
      onClick={(event) => {
        onClick?.(event);
        notify(fallbackMessage);
      }}
    >
      {children}
    </button>
  );
}

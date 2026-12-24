import type { Metadata } from "next";
import { ArrowRight, Compass, Home } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you were looking for has moved, finished its run, or never existed. Head back to Veda to keep watching.",
};

export default function NotFound() {
  return (
    <div className="page-shell not-found-page">
      <div className="page-hero-bg" aria-hidden="true" />
      <div className="container not-found">
        <span className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          Error 404
        </span>
        <p className="not-found-code" aria-hidden="true">
          4<span>0</span>4
        </p>
        <h1>This scene got left on the cutting-room floor.</h1>
        <p className="page-hero-lead">
          The page you were looking for has moved, finished its run, or never
          existed. The good news: there is plenty more to watch back home.
        </p>
        <div className="not-found-actions">
          <Link href="/" className="btn btn-primary btn-lg">
            <Home size={18} aria-hidden="true" />
            Back to home
          </Link>
          <Link href="/guide" className="btn btn-ghost btn-lg">
            <Compass size={18} aria-hidden="true" />
            Browse the guide
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/web-app" className="btn btn-ghost btn-lg">
            Open Web App
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { ArrowRight, Cast, Check, Download, Globe, Info } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { WebApp } from "@/components/webapp/WebApp";

export const metadata: Metadata = {
  title: "Web App — Veda in your browser, no install needed",
  description:
    "Open the interactive Veda Web App: browse the catalogue, search, build My List, queue downloads and use the full-screen player — all in your browser, saved locally with no account.",
  alternates: {
    canonical: "/web-app",
  },
  openGraph: {
    title: "Veda Web App — Every story, every screen, right in your browser",
    description:
      "Browse, search, save and play in an interactive preview of the Veda Web App. No install, no account, nothing uploaded.",
    url: "/web-app",
  },
};

const previewPoints = [
  "No account, email or card needed",
  "My List, progress & downloads stay in this browser",
  "Works on phones, tablets, laptops and TV browsers",
  "Reset everything from Settings inside the app",
];

export default function WebAppPage() {
  return (
    <div className="page-shell webapp-page">
      <PageHero
        eyebrow="Web App"
        title={
          <>
            Veda in your browser.{" "}
            <span className="grad-text">No install. No account.</span>
          </>
        }
        lead="The full Veda interface — browse, search, build My List, queue downloads and open the cinema player — running right here in this tab. It is a live preview of the web app, saved only in this browser."
        crumbs={[{ label: "Web App" }]}
        actions={
          <>
            <Link href="/download" className="btn btn-primary btn-lg">
              <Download size={18} aria-hidden="true" />
              Get native apps
            </Link>
            <Link href="/guide/cast-and-web-cast" className="btn btn-ghost btn-lg">
              <Cast size={18} aria-hidden="true" />
              Cast from the browser
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </>
        }
        asideLabel="About this preview"
        aside={
          <>
            <div className="page-hero-card-head">
              <span className="release-icon" aria-hidden="true">
                <Globe size={22} />
              </span>
              <div>
                <strong>Runs in this tab</strong>
                <span>Preview build · saved locally in your browser</span>
              </div>
            </div>
            <ul>
              {previewPoints.map((point) => (
                <li key={point}>
                  <Check size={15} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/guide/cast-and-web-cast" className="btn btn-ghost btn-sm">
              How the web app works
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section className="webapp-stage" aria-label="Interactive Veda Web App preview">
        <div className="container">
          <WebApp />

          <aside className="doc-tip webapp-footnote">
            <span className="doc-tip-icon" aria-hidden="true">
              <Info size={16} />
            </span>
            <div>
              <strong>An honest preview</strong>
              <p>
                Titles in this demo are an original fictional catalogue, and every
                list, download and playback position is stored in this browser&apos;s
                local storage — nothing is uploaded and there is no sign-up. Casting
                from the browser and local-file access depend on your browser&apos;s
                support. For local folders, offline downloads and the full library
                scan,{" "}
                <Link href="/download" className="text-link">
                  download the native apps
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

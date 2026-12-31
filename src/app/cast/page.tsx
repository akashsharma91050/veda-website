import type { Metadata } from "next";
import { ArrowRight, Cast, Check, Globe, Tv } from "lucide-react";
import Link from "next/link";
import { CastDemo } from "@/components/cast/CastDemo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";
import {
  castCompatibility,
  castFaqs,
  castSteps,
  receiverNotes,
} from "@/data/cast";

export const metadata: Metadata = {
  title: "Cast to TV — Google Cast, DLNA & the Veda Cast receiver",
  description:
    "Send Veda from your phone to the big screen with Google Cast, DLNA and the Veda Cast receiver. Try the interactive casting demo and keep audio, subtitle and episode controls in your hand.",
  alternates: {
    canonical: "/cast",
  },
  openGraph: {
    title: "Veda Cast — Palm to living room in one tap",
    description:
      "Google Cast, DLNA and the Veda Cast receiver for TV browsers. Controls stay in your hand while the TV shows the picture.",
    url: "/cast",
  },
};

const compatIcons = {
  cast: Cast,
  tv: Tv,
  globe: Globe,
} as const;

const heroPoints = [
  "Chromecast, Google TV & Android TV",
  "DLNA smart TVs and media players",
  "Any TV browser with the Veda Cast receiver",
  "Phone stays the remote — audio & subtitles included",
];

export default function CastPage() {
  return (
    <div className="page-shell cast-page">
      <PageHero
        eyebrow="Cast to TV"
        title={
          <>
            Palm to living room{" "}
            <span className="grad-text">in one tap.</span>
          </>
        }
        lead="Send any title or episode from Veda on your phone to the biggest screen in the room. Google Cast and DLNA are built in, and the Veda Cast receiver turns almost any TV browser into a Veda screen — with controls that never leave your hand."
        crumbs={[{ label: "Cast" }]}
        actions={
          <>
            <a href="#cast-demo" className="btn btn-primary btn-lg">
              <Cast size={18} aria-hidden="true" />
              Try the cast demo
            </a>
            <Link href="/cast/receiver" className="btn btn-ghost btn-lg">
              <Tv size={18} aria-hidden="true" />
              Open the TV receiver
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </>
        }
        asideLabel="Ways to cast with Veda"
        aside={
          <>
            <div className="page-hero-card-head">
              <span className="release-icon" aria-hidden="true">
                <Cast size={22} />
              </span>
              <div>
                <strong>Cast where you already watch</strong>
                <span>Google Cast · DLNA · Veda Cast receiver</span>
              </div>
            </div>
            <ul>
              {heroPoints.map((point) => (
                <li key={point}>
                  <Check size={15} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/guide/cast-and-web-cast" className="btn btn-ghost btn-sm">
              Read the casting guide
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section
        id="cast-demo"
        className="section"
        aria-label="Interactive Veda cast demo"
      >
        <div className="container">
          <CastDemo />
        </div>
      </section>

      <section className="section" aria-labelledby="cast-steps-title">
        <div className="container">
          <div className="section-head section-head--split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Three taps, done
              </span>
              <h2 id="cast-steps-title" className="section-title">
                From thumb to <span className="grad-text">the big screen.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="section-head-aside">
              <p>
                No cables, no dongle menus and no re-entering passwords on the TV.
                If your phone can see the screen on your Wi-Fi, Veda can cast to
                it.
              </p>
            </Reveal>
          </div>

          <div className="cast-steps-grid">
            {castSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06} y={18}>
                <article className="card cast-step-card">
                  <span className="cast-step-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cast-compat-title">
        <div className="container">
          <div className="section-head section-head--split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Works with what you own
              </span>
              <h2 id="cast-compat-title" className="section-title">
                Screens that <span className="grad-text">play along.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="section-head-aside">
              <p>
                Veda talks to three casting families, so the TV you already have
                is very likely covered — even if it only has a web browser.
              </p>
            </Reveal>
          </div>

          <div className="cast-compat-grid">
            {castCompatibility.map((group, index) => {
              const Icon = compatIcons[group.icon];
              return (
                <Reveal key={group.group} delay={index * 0.06} y={18}>
                  <article className="card cast-compat-card" data-compat={group.icon}>
                    <div className="cast-compat-head">
                      <span className="cast-compat-icon" aria-hidden="true">
                        <Icon size={21} strokeWidth={1.8} />
                      </span>
                      <h3>{group.group}</h3>
                    </div>
                    <ul className="cast-compat-list">
                      {group.items.map((item) => (
                        <li key={item}>
                          <Check size={14} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="receiver-band-title">
        <div className="container">
          <Reveal className="cast-receiver-band" y={20}>
            <div className="cast-receiver-copy">
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Veda Cast receiver
              </span>
              <h2 id="receiver-band-title">
                No casting built in?{" "}
                <span className="grad-text">Use the TV browser.</span>
              </h2>
              <p>
                Open the Veda Cast receiver page in any modern TV browser and pair
                it with the code shown on screen. It is perfect for hotel TVs,
                projected laptops and smart TVs without Chromecast or DLNA.
              </p>
              <ul className="cast-receiver-list">
                {receiverNotes.map((note) => (
                  <li key={note}>
                    <Check size={14} aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <div className="cast-receiver-actions">
                <Link href="/cast/receiver" className="btn btn-primary">
                  <Tv size={17} aria-hidden="true" />
                  Open the TV receiver
                </Link>
                <Link href="/guide/cast-and-web-cast" className="btn btn-ghost">
                  Casting guide
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div
              className="cast-receiver-mock"
              role="img"
              aria-label="Illustration of the Veda Cast receiver pairing screen showing code VEDA-4K7Q"
            >
              <span className="cast-receiver-mock-label">
                <Tv size={14} aria-hidden="true" />
                Veda Cast receiver
              </span>
              <strong className="cast-receiver-mock-code">VEDA-4K7Q</strong>
              <p className="cast-receiver-mock-hint">
                Open the receiver on your TV, then enter this code from Veda on
                your phone.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="section faq-section"
        aria-labelledby="cast-faq-title"
      >
        <div className="container faq-container">
          <div className="section-head section-head--center">
            <Reveal>
              <span className="eyebrow eyebrow--center">
                <span className="eyebrow-line" aria-hidden="true" />
                Casting questions
                <span className="eyebrow-line" aria-hidden="true" />
              </span>
              <h2 id="cast-faq-title" className="section-title">
                Good to know <span className="grad-text">before you cast.</span>
              </h2>
              <p className="section-lead">
                Protocols, missing TVs, locked phones and keeping your audio and
                subtitles in hand.
              </p>
            </Reveal>
          </div>

          <Reveal y={16}>
            <FaqAccordion items={castFaqs} idPrefix="cast-faq" />
          </Reveal>

          <p className="faq-footnote">
            TV not showing up? The{" "}
            <Link href="/guide/cast-and-web-cast" className="text-link">
              casting chapter
            </Link>{" "}
            walks through Wi-Fi, AP isolation and router settings step by step.
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready for the big screen"
        title="Your phone is the remote. The TV gets the picture."
        text="Grab Veda for your phone or open the web app on the same Wi-Fi, then tap the Cast icon from any title page."
        primary={{ href: "/download", label: "Download Veda" }}
        secondary={{ href: "/cast/receiver", label: "Open TV receiver" }}
        icon={Cast}
      />
    </div>
  );
}

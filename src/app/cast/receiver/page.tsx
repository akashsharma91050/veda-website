import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  Monitor,
  ShieldCheck,
  Smartphone,
  Tv,
} from "lucide-react";
import Link from "next/link";
import { ReceiverPairing } from "@/components/cast/ReceiverPairing";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { receiverNotes } from "@/data/cast";

export const metadata: Metadata = {
  title: "Veda Cast receiver — Turn any TV browser into a Veda screen",
  description:
    "Open the Veda Cast receiver in any modern TV browser, pair it with the code from your phone and keep playback controls in your hand — no app install on the TV needed.",
  alternates: {
    canonical: "/cast/receiver",
  },
  openGraph: {
    title: "Veda Cast receiver — Any TV browser becomes a Veda screen",
    description:
      "Pair your TV browser with Veda on your phone using a simple code. Streams stay on your local network and controls stay in your hand.",
    url: "/cast/receiver",
  },
};

const pairSteps = [
  {
    icon: Tv,
    title: "Open this page on the TV",
    text: "Type this page's address into your TV, set-top box or console browser — or open it on a laptop plugged into a projector. No app store, no install.",
  },
  {
    icon: Smartphone,
    title: "Enter the code from your phone",
    text: "Open Veda on your phone from the same Wi-Fi, tap Cast and choose “Veda Cast receiver”. Type the code shown on the TV (or use the QR shortcut on supported Android TV builds).",
  },
  {
    icon: Monitor,
    title: "Your phone stays the remote",
    text: "Play, pause, seek, change audio and subtitles from your phone. The picture stays on the TV and keeps playing when your phone locks or you leave the room.",
  },
];

export default function CastReceiverPage() {
  return (
    <div className="page-shell cast-receiver-page">
      <PageHero
        eyebrow="Veda Cast receiver"
        title={
          <>
            Your TV browser is{" "}
            <span className="grad-text">the receiver.</span>
          </>
        }
        lead="Any screen with a modern browser can become a Veda screen — hotel TVs, smart TVs without Chromecast, a mini-PC under the desk or a laptop plugged into a projector. Open this page, enter the pairing code from your phone, and keep every control in your hand."
        crumbs={[{ label: "Cast", href: "/cast" }, { label: "Receiver" }]}
        actions={
          <>
            <a href="#pairing" className="btn btn-primary btn-lg">
              <Tv size={18} aria-hidden="true" />
              See the pairing preview
            </a>
            <Link href="/cast" className="btn btn-ghost btn-lg">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to casting
            </Link>
          </>
        }
      />

      <section
        id="pairing"
        className="section"
        aria-label="Veda Cast receiver pairing preview"
      >
        <div className="container">
          <Reveal className="cast-receiver-band" y={20}>
            <div className="cast-receiver-copy">
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Pairing preview
              </span>
              <h2>
                Pair in two steps.{" "}
                <span className="grad-text">Nothing to install on the TV.</span>
              </h2>
              <p>
                This preview shows how the pairing screen looks on a TV. The code
                on the right is interactive — copy it or generate a fresh one to
                see how the TV receiver presents a new pairing session.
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
                <Link href="/download" className="btn btn-primary">
                  <Download size={17} aria-hidden="true" />
                  Get Veda on your phone
                </Link>
                <Link href="/guide/cast-and-web-cast" className="btn btn-ghost">
                  Casting guide
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <ReceiverPairing />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="pair-steps-title">
        <div className="container">
          <div className="section-head section-head--split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                How pairing works
              </span>
              <h2 id="pair-steps-title" className="section-title">
                TV on the wall.{" "}
                <span className="grad-text">Remote in your hand.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="section-head-aside">
              <p>
                The receiver runs entirely in the browser tab on the TV. Your
                phone sends playback commands over your local network — no
                account, no pairing cables and no cloud relay.
              </p>
            </Reveal>
          </div>

          <div className="cast-steps-grid">
            {pairSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.06} y={18}>
                  <article className="card cast-step-card">
                    <div className="cast-step-top">
                      <span className="cast-step-num" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="cast-step-glyph" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal y={16}>
            <aside className="doc-tip">
              <span className="doc-tip-icon" aria-hidden="true">
                <ShieldCheck size={16} />
              </span>
              <div>
                <strong>Private by design</strong>
                <p>
                  Pairing and playback happen on your local network. If your TV
                  browser cannot see the receiver, confirm both devices are on the
                  same Wi-Fi network and that client isolation is disabled on the
                  router — the{" "}
                  <Link href="/guide/cast-and-web-cast" className="text-link">
                    casting chapter
                  </Link>{" "}
                  covers the rest.
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="One app, every screen"
        title="Try it on the TV in the next room."
        text="Install Veda on your phone, open this page in your TV browser, and cast without adding another box or account."
        primary={{ href: "/download", label: "Get Veda on your phone" }}
        secondary={{ href: "/cast", label: "Explore Cast to TV" }}
        icon={Download}
      />
    </div>
  );
}

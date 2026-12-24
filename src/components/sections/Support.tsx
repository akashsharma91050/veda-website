import { Check, Heart, Sparkles } from "lucide-react";
import Link from "next/link";
import { ShareButton } from "@/components/sections/ShareButton";
import { Reveal } from "@/components/ui/Reveal";

const supportPoints = [
  "Every contribution goes straight into playback quality, polish and new platforms.",
  "No paywalls appear later — supporters simply get early builds and our eternal gratitude.",
  "Sharing Veda with a friend who loves movies is just as valuable as a donation.",
];

export function Support() {
  return (
    <section id="donate" className="section support-section" aria-labelledby="support-title">
      <div className="container">
        <Reveal className="support-panel" y={26}>
          <div className="support-glow" aria-hidden="true" />
          <div className="support-grid-lines" aria-hidden="true" />

          <div className="support-main">
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Support Veda
            </span>
            <h2 id="support-title" className="support-title">
              Free to use.
              <br />
              <span className="grad-text">Built to last.</span>
            </h2>
            <p className="support-lead">
              Veda stays free of ads and subscription lock-ins because the people
              who love it choose to keep it growing. If it has earned a place on
              your home screen, help us keep the lights on and the stories rolling.
            </p>
            <div className="support-actions">
              <Link href="/donate" className="btn btn-primary btn-lg">
                <Heart size={18} aria-hidden="true" />
                Become a supporter
              </Link>
              <ShareButton />
            </div>
            <p className="support-note">
              <Sparkles size={14} aria-hidden="true" />
              No account required. No guilt attached. Just good films and good people.
            </p>
          </div>

          <div className="support-side">
            <div className="support-card">
              <span className="support-card-kicker">The Veda promise</span>
              <blockquote>
                &ldquo;Stories bring us together. Software should too.&rdquo;
              </blockquote>
              <ul>
                {supportPoints.map((point) => (
                  <li key={point}>
                    <span className="support-check" aria-hidden="true">
                      <Check size={13} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

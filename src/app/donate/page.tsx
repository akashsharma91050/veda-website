import type { Metadata } from "next";
import { Heart, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { DonatePanel } from "@/components/donate/DonatePanel";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { allocation, donateFaqs } from "@/data/donate";

export const metadata: Metadata = {
  title: "Donate — Keep Veda free, independent and ad-free",
  description:
    "Support Veda with a one-time or monthly donation. Every feature stays free for everyone — donations cover test devices, hosting, release signing and the time behind each release.",
  alternates: {
    canonical: "/donate",
  },
  openGraph: {
    title: "Support Veda — Free for everyone, powered by people",
    description:
      "No ads, no data selling, no paywalls. Donations keep Veda independent and every feature free.",
    url: "/donate",
  },
};

export default function DonatePage() {
  return (
    <div className="page-shell donate-page">
      <PageHero
        eyebrow="Support Veda"
        title={
          <>
            Free for everyone.{" "}
            <span className="grad-text">Powered by people.</span>
          </>
        }
        lead="Veda has no ads, no investors and nothing to sell about you. Donations cover the unglamorous essentials — test devices, hosting, build signing and the hours that go into every release. Supporters never unlock secret features: everything stays free for everyone."
        crumbs={[{ label: "Donate" }]}
        actions={
          <>
            <a href="#give" className="btn btn-primary btn-lg">
              <Heart size={18} aria-hidden="true" />
              Choose an amount
            </a>
            <Link href="/community" className="btn btn-ghost btn-lg">
              <Users size={18} aria-hidden="true" />
              Other ways to help
            </Link>
          </>
        }
      />

      <section id="give" className="section" aria-label="Choose a donation">
        <div className="container">
          <DonatePanel />
        </div>
      </section>

      <section className="section" aria-labelledby="allocation-title">
        <div className="container allocation-layout">
          <Reveal className="allocation-copy">
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Where it goes
            </span>
            <h2 id="allocation-title">
              Every rupee is <span className="grad-text">accountable.</span>
            </h2>
            <p>
              Veda is independent and volunteer-built, with no ad revenue and no
              investors. This is the planned split of ongoing support for the
              2026 release cycle — reviewed as the project grows and always
              published on this page.
            </p>
            <div className="allocation-note">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>
                We do not sell supporter data or show ads to make up any
                shortfall. If costs outgrow donations, the first response is
                slower release cadence — never a paywall.
              </span>
            </div>
          </Reveal>

          <Reveal className="card allocation-card" delay={0.08} y={20}>
            {allocation.map((row) => (
              <div className="allocation-row" key={row.label}>
                <div className="allocation-top">
                  <span className="allocation-label">
                    <span
                      className="allocation-dot"
                      style={{ background: row.color }}
                      aria-hidden="true"
                    />
                    {row.label}
                  </span>
                  <span className="allocation-percent">{row.percent}%</span>
                </div>
                <div
                  className="allocation-track"
                  role="progressbar"
                  aria-label={`${row.label} allocation`}
                  aria-valuenow={row.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <span
                    className="allocation-fill"
                    style={{ width: `${row.percent}%`, background: row.color }}
                  />
                </div>
                <p className="allocation-detail">{row.detail}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section
        className="section faq-section"
        aria-labelledby="donate-faq-title"
      >
        <div className="container faq-container">
          <div className="section-head section-head--center">
            <Reveal>
              <span className="eyebrow eyebrow--center">
                <span className="eyebrow-line" aria-hidden="true" />
                Donation questions
                <span className="eyebrow-line" aria-hidden="true" />
              </span>
              <h2 id="donate-faq-title" className="section-title">
                Honest answers,{" "}
                <span className="grad-text">before you give.</span>
              </h2>
              <p className="section-lead">
                No pressure and no surprises — what donations do, what they never
                unlock and how payments work.
              </p>
            </Reveal>
          </div>

          <Reveal y={16}>
            <FaqAccordion items={donateFaqs} idPrefix="donate-faq" />
          </Reveal>

          <p className="faq-footnote">
            Another way to help costs nothing:{" "}
            <Link href="/community" className="text-link">
              see other ways to contribute
            </Link>{" "}
            — testing, translating, answering questions or simply telling a
            friend.
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Beyond donating"
        title="Sharing Veda costs nothing — and means everything."
        text="Tell one film-loving friend, test a Beta build or answer a question in the community. That support keeps the project alive just as much as a donation."
        primary={{ href: "/community", label: "Join the community" }}
        secondary={{ href: "/download", label: "Download Veda" }}
        icon={Heart}
      />
    </div>
  );
}

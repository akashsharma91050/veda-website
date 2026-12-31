import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bug,
  Check,
  Code2,
  Heart,
  Mail,
  MessageCircle,
  Share2,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { ContactForm } from "@/components/community/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ShareButton } from "@/components/sections/ShareButton";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { siteConfig } from "@/config/site";
import {
  betaChecklist,
  communityFaqs,
  communityStats,
  communityValues,
  contributeWays,
  type ContributeWay,
} from "@/data/community";

export const metadata: Metadata = {
  title: "Community — Contributors, support and ways to help",
  description:
    "Read the community values, join the Beta channel, learn how to report bugs properly, explore ways to help and get in touch — every kind of help counts.",
  alternates: {
    canonical: "/community",
  },
  openGraph: {
    title: "Veda Community — Great software is a conversation",
    description:
      "Contributors, testers and translators build Veda together. See how to jump in and help.",
    url: "/community",
  },
};

const contributeIcons: Record<ContributeWay["icon"], LucideIcon> = {
  message: MessageCircle,
  bug: Bug,
  code: Code2,
  star: Star,
  heart: Heart,
  share: Share2,
};

const heroPoints = [
  "Every release credits its contributors",
  "Beta testers shape what ships next",
  "No question is too basic",
  "Reports with logs get fixed faster",
];

export default function CommunityPage() {
  const contactEmail = siteConfig.links.email;

  return (
    <div className="page-shell community-page">
      <PageHero
        eyebrow="Community"
        title={
          <>
            Great software is{" "}
            <span className="grad-text">a conversation.</span>
          </>
        }
        lead="Veda is shaped in the open by people who watch films on phones, TVs and laptops — testers, translators, plugin authors, moderators and developers. Here is how we treat each other and how you can jump in."
        crumbs={[{ label: "Community" }]}
        actions={
          <>
            <SmartLink
              href={siteConfig.links.community}
              className="btn btn-primary btn-lg"
              fallbackMessage="The community chat is opening soon — use the contact form below in the meantime."
            >
              <MessageCircle size={18} aria-hidden="true" />
              Join the community
            </SmartLink>
            <SmartLink
              href={siteConfig.links.github}
              className="btn btn-ghost btn-lg"
              fallbackMessage="The GitHub repository is not public yet — send a note below and we will tell you when it opens."
            >
              <FaGithub size={18} aria-hidden="true" />
              GitHub
            </SmartLink>
          </>
        }
        asideLabel="Community at a glance"
        aside={
          <>
            <div className="page-hero-card-head">
              <span className="release-icon" aria-hidden="true">
                <Users size={22} />
              </span>
              <div>
                <strong>Open, kind and credit-first</strong>
                <span>Contributors, testers and translators</span>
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
            <a href="#contribute" className="btn btn-ghost btn-sm">
              Ways to help
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </>
        }
      />

      <section className="community-stats-section" aria-label="Community at a glance">
        <div className="container">
          <div className="community-stats">
            {communityStats.map((stat) => (
              <div className="community-stat" key={stat.label}>
                <strong className="community-stat-value">{stat.value}</strong>
                <span className="community-stat-label">{stat.label}</span>
                <span className="community-stat-detail">{stat.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contribute"
        className="section"
        aria-labelledby="contribute-title"
      >
        <div className="container">
          <div className="section-head section-head--split">
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Ways to help
              </span>
              <h2 id="contribute-title" className="section-title">
                You do not need to code{" "}
                <span className="grad-text">to contribute.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="section-head-aside">
              <p>
                Answering a question, testing a beta build, improving a guide
                chapter or telling one friend who loves films — all of it moves
                Veda forward.
              </p>
            </Reveal>
          </div>

          <div className="contribute-grid">
            {contributeWays.map((way, index) => {
              const Icon = contributeIcons[way.icon];
              return (
                <Reveal key={way.id} delay={(index % 3) * 0.05} y={18}>
                  <article className="card contribute-card" data-way={way.id}>
                    <span className="contribute-icon" aria-hidden="true">
                      <Icon size={19} strokeWidth={1.9} />
                    </span>
                    <h3>{way.title}</h3>
                    <p>{way.text}</p>
                    {way.id === "share" ? (
                      <div className="contribute-share">
                        <ShareButton />
                      </div>
                    ) : way.href ? (
                      <Link href={way.href} className="contribute-link">
                        {way.linkLabel}
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    ) : null}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container community-split">
          <div>
            <div className="section-head">
              <Reveal>
                <span className="eyebrow">
                  <span className="eyebrow-line" aria-hidden="true" />
                  House rules
                </span>
                <h2 id="values-title" className="section-title">
                  Kind first. <span className="grad-text">Clear always.</span>
                </h2>
                <p className="section-lead">
                  Four small promises that keep the community useful for
                  everyone, whether you are flashing your first APK or writing
                  your tenth plugin.
                </p>
              </Reveal>
            </div>

            <div className="values-grid">
              {communityValues.map((value, index) => (
                <Reveal key={value.title} delay={(index % 2) * 0.05} y={16}>
                  <article className="card value-card">
                    <span className="value-num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.08} y={20}>
            <aside className="card beta-card" aria-labelledby="beta-title">
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Beta channel
              </span>
              <h3 id="beta-title">Try what is next. Tell us what breaks.</h3>
              <p>
                Beta builds ship upcoming features before they reach Stable.
                Follow these four habits and your bug report becomes a fix in
                days, not months.
              </p>
              <ol className="beta-checklist">
                {betaChecklist.map((item, index) => (
                  <li key={item}>
                    <span className="beta-check-num" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
              <Link href="/guide/beta-updates" className="btn btn-ghost">
                Read the beta guide
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </aside>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-title">
        <div className="container contact-layout">
          <Reveal className="contact-intro">
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Talk to a human
            </span>
            <h2 id="contact-title">
              Questions, ideas or{" "}
              <span className="grad-text">a bug to report?</span>
            </h2>
            <p>
              Pick the channel that fits best. Bug reports with a clean log and
              reproduction steps get fixed fastest; kind words and plugin ideas
              are just as welcome.
            </p>

            <div className="contact-channels">
              <SmartLink
                href={siteConfig.links.community}
                className="contact-channel"
                fallbackMessage="The community chat is not linked yet — use the form and we will pass it on."
              >
                <span className="contact-channel-icon" aria-hidden="true">
                  <MessageCircle size={18} />
                </span>
                <div className="contact-channel-copy">
                  <strong>Community chat</strong>
                  <span>Fastest answers from other Veda users</span>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </SmartLink>

              <SmartLink
                href={siteConfig.links.github}
                className="contact-channel"
                fallbackMessage="GitHub is not linked yet — send your report through the form instead."
              >
                <span className="contact-channel-icon" aria-hidden="true">
                  <FaGithub size={18} />
                </span>
                <div className="contact-channel-copy">
                  <strong>GitHub</strong>
                  <span>Bug reports, plugin ideas and code</span>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </SmartLink>

              <SmartLink
                href={contactEmail ? `mailto:${contactEmail}` : ""}
                className="contact-channel"
                fallbackMessage="No email address is published yet — the contact form is the way to reach us."
              >
                <span className="contact-channel-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div className="contact-channel-copy">
                  <strong>Email</strong>
                  <span>
                    {contactEmail || "Direct line for private notes"}
                  </span>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </SmartLink>

              <Link href="/guide/report-bugs" className="contact-channel">
                <span className="contact-channel-icon" aria-hidden="true">
                  <Bug size={18} />
                </span>
                <div className="contact-channel-copy">
                  <strong>Report a bug the right way</strong>
                  <span>How to capture a clean log before posting</span>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} y={20}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section
        className="section faq-section"
        aria-labelledby="community-faq-title"
      >
        <div className="container faq-container">
          <div className="section-head section-head--center">
            <Reveal>
              <span className="eyebrow eyebrow--center">
                <span className="eyebrow-line" aria-hidden="true" />
                Community questions
                <span className="eyebrow-line" aria-hidden="true" />
              </span>
              <h2 id="community-faq-title" className="section-title">
                Good to know{" "}
                <span className="grad-text">before you jump in.</span>
              </h2>
              <p className="section-lead">
                Where people hang out, how credit works and what to expect when
                you contribute.
              </p>
            </Reveal>
          </div>

          <Reveal y={16}>
            <FaqAccordion items={communityFaqs} idPrefix="community-faq" />
          </Reveal>

          <p className="faq-footnote">
            New here? Start with the{" "}
            <Link href="/guide/getting-started" className="text-link">
              Getting started chapter
            </Link>{" "}
            or{" "}
            <Link href="/guide/report-bugs" className="text-link">
              learn to report bugs like a pro
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Stay close"
        title="The best way to help is to show up."
        text="Say hello in the community, test a beta build, answer a question or share a setup that works — every bit of it ships in the next release."
        primary={{ href: "/guide", label: "Read the Veda Guide" }}
        secondary={{ href: "/download", label: "Download Veda" }}
        icon={Users}
      />
    </div>
  );
}

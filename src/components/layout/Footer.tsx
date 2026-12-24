import { ArrowUp, Mail } from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { VedaMark } from "@/components/art/VedaMark";
import { SmartLink } from "@/components/ui/SmartLink";
import { siteConfig } from "@/config/site";

const productLinks = [
  { label: "All features", href: "/features" },
  { label: "Web App", href: "/web-app" },
  { label: "Cast to your TV", href: "/cast" },
  { label: "Veda Cast receiver", href: "/cast/receiver" },
  { label: "Download", href: "/download" },
  { label: "Changelog", href: "/changelog" },
];

const guideLinks = [
  { label: "Veda Guide home", href: "/guide" },
  { label: "Getting started", href: "/guide/getting-started" },
  { label: "Add sources & providers", href: "/guide/adding-sources" },
  { label: "Local content", href: "/guide/local-content" },
  { label: "Cast & Web Cast", href: "/guide/cast-and-web-cast" },
  { label: "Provider not loading?", href: "/guide/bypass-isp-blocking" },
  { label: "Troubleshooting", href: "/guide/troubleshooting" },
];

const communityLinks = [
  { label: "Community hub", href: "/community" },
  { label: "Community values", href: "/community#values-title" },
  { label: "Beta channel", href: "/guide/beta-updates" },
  { label: "Report a bug", href: "/guide/report-bugs" },
  { label: "Support Veda", href: "/donate" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Contact the team", href: "/community#contact" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <VedaMark href="/" />
          <p>
            Every story. Every screen. Veda brings your movies, series, live TV
            and personal library together in one private, beautiful streaming
            app.
          </p>
          <div className="footer-status">
            <span className="status-dot" aria-hidden="true" />
            Free to use · Private by design
          </div>
          <div className="footer-brand-actions">
            <Link href="/download" className="btn btn-primary btn-sm">
              Download Veda
            </Link>
            <Link href="/web-app" className="btn btn-ghost btn-sm">
              Try Web App
            </Link>
          </div>
        </div>

        <nav className="footer-col" aria-label="Product">
          <h3>Product</h3>
          <ul>
            {productLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Guide">
          <h3>Guide</h3>
          <ul>
            {guideLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Community">
          <h3>Community</h3>
          <ul>
            {communityLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
            <li>
              <SmartLink
                href={siteConfig.links.github}
                className="footer-inline-icon"
                fallbackMessage="The GitHub repository is opening to the public soon. Check back shortly."
              >
                <FaGithub size={14} aria-hidden="true" />
                GitHub
              </SmartLink>
            </li>
            <li>
              <SmartLink
                href={siteConfig.links.community}
                className="footer-inline-icon"
                fallbackMessage="Community chat links are opening soon — the Community page has everything else."
              >
                <Mail size={14} aria-hidden="true" />
                Discord
              </SmartLink>
            </li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Legal and support">
          <h3>Legal &amp; support</h3>
          <ul>
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
            {siteConfig.links.email ? (
              <li>
                <a
                  href={`mailto:${siteConfig.links.email}`}
                  className="footer-inline-icon"
                >
                  <Mail size={14} aria-hidden="true" />
                  {siteConfig.links.email}
                </a>
              </li>
            ) : null}
            <li>
              <SmartLink
                href={siteConfig.links.donate}
                className="footer-inline-icon"
                fallbackMessage="Donations are opening soon. Thank you for wanting to support Veda!"
              >
                Donate
              </SmartLink>
            </li>
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Veda. Crafted for people who love stories.</p>
        <div className="footer-bottom-right">
          <span>No trackers on this site either.</span>
          <Link href="/#home" className="footer-top-link" aria-label="Back to top">
            Back to top
            <ArrowUp size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="footer-giant" aria-hidden="true">
        <span>VEDA</span>
      </div>
    </footer>
  );
}

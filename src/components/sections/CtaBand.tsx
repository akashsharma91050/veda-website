import { ArrowRight, Download, Globe, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

type CtaBandProps = {
  title?: string;
  text?: string;
  eyebrow?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
  icon?: LucideIcon;
};

/** Shared end-of-page call to action used across hub and detail pages. */
export function CtaBand({
  eyebrow = "Ready when you are",
  title = "Press play on your next favourite story.",
  text = "Download Veda for your phone, TV or desktop, or open the web app and start watching in seconds. Free, private and built for every screen.",
  primary = { href: "/download", label: "Download Veda" },
  secondary = { href: "/web-app", label: "Open Web App" },
  icon: PrimaryIcon = Download,
}: CtaBandProps) {
  return (
    <section className="section cta-band-section" aria-label="Get Veda">
      <div className="container">
        <Reveal className="cta-band" y={22}>
          <div className="cta-band-glow" aria-hidden="true" />
          <div className="cta-band-copy">
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              {eyebrow}
            </span>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-band-actions">
            <Link href={primary.href} className="btn btn-primary btn-lg">
              <PrimaryIcon size={18} aria-hidden="true" />
              {primary.label}
            </Link>
            <Link href={secondary.href} className="btn btn-ghost btn-lg">
              <Globe size={17} aria-hidden="true" />
              {secondary.label}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

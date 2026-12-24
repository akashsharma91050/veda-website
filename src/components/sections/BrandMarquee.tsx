import { Sparkles } from "lucide-react";

const marqueeItems = [
  "4K HDR",
  "Spatial audio",
  "Smart cast",
  "Offline library",
  "Multi-language subtitles",
  "Zero ads",
  "Cross-device sync",
  "Private by design",
];

/**
 * Full-bleed capability ticker between the hero and features.
 * Duplicated once for a seamless loop; the duplicate stays hidden from
 * assistive tech so the list is announced only once.
 */
export function BrandMarquee() {
  return (
    <section className="marquee" aria-label="Veda highlights">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
            {marqueeItems.map((item) => (
              <span className="marquee-item" key={`${copy}-${item}`}>
                <Sparkles size={15} aria-hidden="true" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

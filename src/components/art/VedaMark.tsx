import Image from "next/image";
import Link from "next/link";

type VedaMarkProps = {
  /** Hide the "Veda" wordmark and show only the icon. */
  iconOnly?: boolean;
  className?: string;
  href?: string;
  /** Accessible label when rendered without a wordmark. */
  label?: string;
};

/**
 * The Veda identity: the coral light-ribbon emblem followed by the wordmark.
 * The emblem is the same artwork used for the app icon, favicons and social card.
 */
export function VedaMark({
  iconOnly = false,
  className = "",
  href,
  label = "Veda home",
}: VedaMarkProps) {
  const content = (
    <>
      <span className="brand-mark" aria-hidden="true">
        <Image
          src="/icon-512.png"
          alt=""
          width={512}
          height={512}
          sizes="48px"
          loading="eager"
          draggable={false}
        />
      </span>
      {!iconOnly && <span className="brand-word">Veda</span>}
    </>
  );

  const classes = `brand ${iconOnly ? "brand--icon" : ""} ${className}`.trim();

  if (!href) {
    return (
      <span className={classes} aria-label={iconOnly ? label : undefined}>
        {content}
      </span>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={label}>
      {content}
    </Link>
  );
}

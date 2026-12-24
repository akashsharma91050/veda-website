"use client";

import { Star } from "lucide-react";
import { useId } from "react";
import type { CatalogTitle, PosterTheme } from "@/data/content";

type PosterBackdropProps = {
  theme: PosterTheme;
  className?: string;
};

/**
 * Original, code-drawn poster artwork for the fictional Veda preview catalog.
 * Every piece is an inline SVG that crops gracefully from phone thumbnails to
 * a full 16:9 cinema screen — no external images, no licensing worries.
 */
export function PosterBackdrop({ theme, className = "" }: PosterBackdropProps) {
  const rawId = useId();
  const u = rawId.replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg
      className={`poster-art ${className}`.trim()}
      viewBox="0 0 800 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {theme === "neon-dhara" && <NeonDhara u={u} />}
      {theme === "raag" && <Raag u={u} />}
      {theme === "orbit-9" && <OrbitNine u={u} />}
      {theme === "kaal" && <Kaal u={u} />}
      {theme === "monsoon" && <Monsoon u={u} />}
      {theme === "pale-blue" && <PaleBlue u={u} />}
      {theme === "agni" && <Agni u={u} />}
      {theme === "silsila" && <Silsila u={u} />}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Individual artworks                                                       */
/* -------------------------------------------------------------------------- */

function NeonDhara({ u }: { u: string }) {
  const windows = [
    [42, 500], [58, 535], [74, 570], [96, 560], [128, 520], [144, 556],
    [160, 590], [642, 505], [658, 540], [632, 572], [678, 560], [706, 530],
    [724, 568], [590, 540], [606, 575], [556, 566],
  ];

  return (
    <>
      <defs>
        <linearGradient id={`sky-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#021018" />
          <stop offset="48%" stopColor="#08313d" />
          <stop offset="100%" stopColor="#031018" />
        </linearGradient>
        <radialGradient id={`sun-${u}`} cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#ffd58f" />
          <stop offset="36%" stopColor="#ff9166" />
          <stop offset="100%" stopColor="#ff4d66" />
        </radialGradient>
        <linearGradient id={`haze-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#39c7d8" stopOpacity="0" />
          <stop offset="100%" stopColor="#39c7d8" stopOpacity="0.35" />
        </linearGradient>
        <clipPath id={`sunclip-${u}`}>
          <circle cx="400" cy="348" r="156" />
        </clipPath>
      </defs>

      <rect width="800" height="800" fill={`url(#sky-${u})`} />
      <circle cx="400" cy="348" r="280" fill="#ff7f61" opacity="0.09" />
      <circle cx="400" cy="348" r="156" fill={`url(#sun-${u})`} />
      <g clipPath={`url(#sunclip-${u})`}>
        {[402, 430, 454, 474, 490, 503].map((y, index) => (
          <rect
            key={y}
            x="230"
            y={y}
            width="340"
            height={4 + index * 3.4}
            fill="#06232c"
            opacity={0.82 - index * 0.06}
          />
        ))}
      </g>

      {/* Thin flight trails in the sky */}
      <path d="M92 228 C190 196 270 214 336 258" stroke="#7fe3e8" strokeWidth="2" fill="none" opacity="0.28" />
      <path d="M520 188 C602 204 660 246 700 300" stroke="#7fe3e8" strokeWidth="2" fill="none" opacity="0.2" />

      {/* City skyline */}
      <g fill="#041a22">
        <path d="M0 470 H48 V800 H0 Z" />
        <path d="M40 520 H118 V800 H40 Z" />
        <path d="M70 500 L95 480 L120 500 V520 H70 Z" />
        <path d="M118 560 H180 V800 H118 Z" />
        <path d="M172 512 H230 V800 H172 Z" />
        <path d="M286 588 H332 V800 H286 Z" />
        <path d="M520 566 H574 V800 H520 Z" />
        <path d="M576 492 H644 V800 H576 Z" />
        <path d="M612 472 L644 444 L676 472 V800 H612 Z" />
        <path d="M676 536 H742 V800 H676 Z" />
        <path d="M738 490 H800 V800 H738 Z" />
      </g>
      <g fill="#ffb07b" opacity="0.82">
        {windows.map(([x, y], index) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="6" height="10" rx="1.4" opacity={index % 3 === 0 ? 0.42 : 0.86} />
        ))}
      </g>

      <rect x="0" y="600" width="800" height="200" fill={`url(#haze-${u})`} />
      <rect x="0" y="612" width="800" height="2" fill="#7fe7ec" opacity="0.25" />

      {/* Foreground ridge and lone figure under an umbrella */}
      <path d="M0 700 C150 646 272 660 400 680 C530 700 668 640 800 668 V800 H0 Z" fill="#020b0f" />
      <g fill="#02090c">
        <circle cx="404" cy="592" r="9" />
        <path d="M389 668 C390 634 395 612 404 608 C413 612 418 634 419 668 Z" />
        <path d="M358 594 C366 568 384 558 404 558 C424 558 442 568 450 594 C438 585 428 587 421 594 C414 585 404 585 398 594 C390 586 370 585 358 594 Z" fill="#031217" stroke="#68d7e0" strokeOpacity="0.4" strokeWidth="1.5" />
        <path d="M404 594 V654" stroke="#031217" strokeWidth="3" strokeLinecap="round" />
      </g>
      <ellipse cx="404" cy="678" rx="78" ry="7" fill="#39c7d8" opacity="0.16" />
    </>
  );
}

function Raag({ u }: { u: string }) {
  const bokeh = [
    [180, 250, 24, 0.3], [600, 220, 34, 0.2], [250, 420, 14, 0.35],
    [560, 470, 18, 0.28], [650, 560, 10, 0.3], [142, 560, 12, 0.22],
    [505, 190, 9, 0.36], [330, 270, 7, 0.4], [690, 360, 8, 0.25],
  ];

  return (
    <>
      <defs>
        <linearGradient id={`bg-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#180807" />
          <stop offset="52%" stopColor="#40140f" />
          <stop offset="100%" stopColor="#120605" />
        </linearGradient>
        <radialGradient id={`glow-${u}`} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#ffbf63" stopOpacity="0.55" />
          <stop offset="52%" stopColor="#c9502e" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#180807" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`gold-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe2a3" />
          <stop offset="100%" stopColor="#d88737" />
        </linearGradient>
        <linearGradient id={`body-${u}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6a2119" />
          <stop offset="100%" stopColor="#1d0907" />
        </linearGradient>
      </defs>

      <rect width="800" height="800" fill={`url(#bg-${u})`} />
      <rect width="800" height="800" fill={`url(#glow-${u})`} />

      {bokeh.map(([cx, cy, r, o], index) => (
        <circle key={index} cx={cx} cy={cy} r={r} fill="#ffc775" opacity={o} />
      ))}

      {/* Concentric temple arches */}
      {[0, 46, 92].map((offset, index) => (
        <path
          key={offset}
          d={`M${250 + offset} 610 V${392 + offset * 0.4} C${250 + offset} ${252 + offset * 0.5} ${318 + offset * 0.4} ${176 + offset * 0.6} 400 ${176 + offset * 0.6} C${482 - offset * 0.4} ${176 + offset * 0.6} ${550 - offset} ${252 + offset * 0.5} ${550 - offset} ${392 + offset * 0.4} V610`}
          fill="none"
          stroke="#f5bb69"
          strokeWidth={index === 0 ? 3.2 : 1.6}
          opacity={0.7 - index * 0.2}
        />
      ))}

      {/* Tanpura body and strings */}
      <ellipse cx="400" cy="540" rx="72" ry="94" fill={`url(#body-${u})`} stroke="#f2b766" strokeWidth="2.2" opacity="0.92" />
      <ellipse cx="400" cy="520" rx="38" ry="56" fill="#1b0807" opacity="0.7" />
      <g stroke={`url(#gold-${u})`} strokeLinecap="round">
        <line x1="312" y1="226" x2="312" y2="606" strokeWidth="1.6" opacity="0.45" />
        <line x1="356" y1="204" x2="356" y2="606" strokeWidth="2.2" opacity="0.72" />
        <line x1="400" y1="190" x2="400" y2="606" strokeWidth="2.8" />
        <line x1="444" y1="204" x2="444" y2="606" strokeWidth="2.2" opacity="0.72" />
        <line x1="488" y1="226" x2="488" y2="606" strokeWidth="1.6" opacity="0.45" />
      </g>
      <line x1="228" y1="612" x2="572" y2="612" stroke="#f5bb69" strokeWidth="2" opacity="0.55" />
      <circle cx="400" cy="370" r="5" fill="#ffe7b3" opacity="0.9" />

      {/* Rising notes of light */}
      {[0, 1, 2, 3].map((index) => (
        <path
          key={index}
          d={`M${280 + index * 70} 640 C${262 + index * 78} 610 ${296 + index * 70} 590 ${280 + index * 70} 562`}
          fill="none"
          stroke="#ffd58d"
          strokeWidth="2"
          strokeLinecap="round"
          opacity={0.2 + index * 0.1}
        />
      ))}
      <rect x="0" y="640" width="800" height="160" fill="#0d0404" opacity="0.45" />
    </>
  );
}

function OrbitNine({ u }: { u: string }) {
  const stars = [
    [92, 208, 2.2], [168, 292, 1.5], [228, 186, 2], [286, 256, 1.2],
    [536, 208, 1.8], [610, 268, 2.2], [676, 198, 1.4], [718, 326, 1.8],
    [132, 384, 1.2], [690, 450, 1.5], [254, 472, 1.6], [574, 148, 1.2],
    [380, 164, 1.5], [86, 320, 1.6], [460, 226, 1.1],
  ];

  return (
    <>
      <defs>
        <linearGradient id={`bg-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#04051a" />
          <stop offset="55%" stopColor="#10113c" />
          <stop offset="100%" stopColor="#04040d" />
        </linearGradient>
        <radialGradient id={`planet-${u}`} cx="32%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#ffd59e" />
          <stop offset="34%" stopColor="#ff9662" />
          <stop offset="70%" stopColor="#a84545" />
          <stop offset="100%" stopColor="#2a1027" />
        </radialGradient>
        <linearGradient id={`ring-${u}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff8d6a" stopOpacity="0.1" />
          <stop offset="35%" stopColor="#ffc78d" />
          <stop offset="70%" stopColor="#ff7d61" />
          <stop offset="100%" stopColor="#7b84ff" stopOpacity="0.25" />
        </linearGradient>
        <clipPath id={`front-${u}`}>
          <rect x="100" y="392" width="600" height="190" />
        </clipPath>
        <radialGradient id={`halo-${u}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff9c70" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ff9c70" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="800" height="800" fill={`url(#bg-${u})`} />
      {stars.map(([cx, cy, r], index) => (
        <circle key={index} cx={cx} cy={cy} r={r} fill="#f4efff" opacity={index % 3 === 0 ? 0.75 : 0.42} />
      ))}
      <circle cx="432" cy="382" r="290" fill={`url(#halo-${u})`} />

      {/* Distant moon */}
      <circle cx="196" cy="268" r="30" fill="#d7d5ff" opacity="0.82" />
      <circle cx="186" cy="258" r="8" fill="#b9b5f2" opacity="0.5" />
      <circle cx="206" cy="278" r="5" fill="#b9b5f2" opacity="0.42" />

      {/* Back ring */}
      <ellipse cx="440" cy="382" rx="286" ry="68" fill="none" stroke={`url(#ring-${u})`} strokeWidth="10" opacity="0.45" transform="rotate(-16 440 382)" />

      {/* Planet */}
      <circle cx="440" cy="382" r="150" fill={`url(#planet-${u})`} />
      <path d="M310 430 C360 468 478 490 566 434 C538 494 486 532 440 532 C384 532 334 492 310 430 Z" fill="#1b0a22" opacity="0.55" />
      <ellipse cx="398" cy="316" rx="70" ry="22" fill="#ffe3bd" opacity="0.16" transform="rotate(-22 398 316)" />

      {/* Front ring */}
      <g clipPath={`url(#front-${u})`}>
        <ellipse cx="440" cy="382" rx="286" ry="68" fill="none" stroke={`url(#ring-${u})`} strokeWidth="12" transform="rotate(-16 440 382)" />
        <ellipse cx="440" cy="382" rx="304" ry="79" fill="none" stroke="#ffe0c2" strokeWidth="1.5" opacity="0.36" transform="rotate(-16 440 382)" />
      </g>

      {/* Tiny explorer craft and its trail */}
      <path d="M112 566 C170 530 214 514 262 506" fill="none" stroke="#ffbf92" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="1 9" opacity="0.8" />
      <g transform="translate(260 502) rotate(-12)">
        <path d="M0 0 L24 6 L0 12 L6 6 Z" fill="#ffe3c8" />
        <path d="M2 13 L-10 20 L2 9 Z" fill="#ff8f69" opacity="0.85" />
      </g>
    </>
  );
}

function Kaal({ u }: { u: string }) {
  const embers = [
    [162, 276, 4], [222, 198, 2.4], [604, 242, 3.2], [656, 342, 2.2],
    [136, 448, 2.6], [682, 486, 3.8], [286, 162, 1.8], [542, 168, 2],
    [196, 594, 3], [628, 588, 2.4],
  ];

  return (
    <>
      <defs>
        <linearGradient id={`bg-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080506" />
          <stop offset="52%" stopColor="#280a0d" />
          <stop offset="100%" stopColor="#060304" />
        </linearGradient>
        <linearGradient id={`slash-${u}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff4f3d" stopOpacity="0" />
          <stop offset="48%" stopColor="#ff6b47" />
          <stop offset="100%" stopColor="#ffbd63" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id={`face-${u}`} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#5a1414" />
          <stop offset="100%" stopColor="#170607" />
        </radialGradient>
      </defs>

      <rect width="800" height="800" fill={`url(#bg-${u})`} />
      <circle cx="400" cy="374" r="260" fill="#ff5b3f" opacity="0.07" />

      {/* Blazing diagonal slash */}
      <path d="M60 668 L748 130" stroke={`url(#slash-${u})`} strokeWidth="88" strokeLinecap="round" opacity="0.3" />
      <path d="M60 668 L748 130" stroke={`url(#slash-${u})`} strokeWidth="5" strokeLinecap="round" opacity="0.85" />

      {/* Clock face */}
      <circle cx="400" cy="372" r="182" fill={`url(#face-${u})`} stroke="#ffb55d" strokeWidth="4.5" opacity="0.95" />
      <circle cx="400" cy="372" r="150" fill="none" stroke="#ffb55d" strokeWidth="1.6" opacity="0.28" />
      {Array.from({ length: 12 }).map((_, index) => (
        <line
          key={index}
          x1="400"
          y1="202"
          x2="400"
          y2={index % 3 === 0 ? 232 : 220}
          stroke="#ffc370"
          strokeWidth={index % 3 === 0 ? 5 : 2}
          strokeLinecap="round"
          opacity={index % 3 === 0 ? 0.95 : 0.55}
          transform={`rotate(${index * 30} 400 372)`}
        />
      ))}
      <line x1="400" y1="372" x2="478" y2="318" stroke="#ffd08b" strokeWidth="8" strokeLinecap="round" />
      <line x1="400" y1="372" x2="318" y2="426" stroke="#ff7a5b" strokeWidth="5" strokeLinecap="round" />
      <circle cx="400" cy="372" r="13" fill="#ffd08b" />
      <circle cx="400" cy="372" r="5" fill="#2b0a0a" />

      {/* Embers */}
      {embers.map(([cx, cy, r], index) => (
        <circle key={index} cx={cx} cy={cy} r={r} fill="#ff9f5e" opacity={0.35 + (index % 4) * 0.14} />
      ))}

      <path d="M0 668 C134 632 242 650 356 672 C488 698 622 640 800 654 V800 H0 Z" fill="#050304" opacity="0.9" />
    </>
  );
}

function Monsoon({ u }: { u: string }) {
  const drops = Array.from({ length: 38 }).map((_, index) => {
    const x = (index * 73 + 41) % 820 - 10;
    const y = (index * 97 + 23) % 640 + 40;
    const length = 30 + (index % 5) * 14;
    return { x, y, length, opacity: 0.12 + (index % 4) * 0.06 };
  });

  return (
    <>
      <defs>
        <linearGradient id={`bg-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06141b" />
          <stop offset="48%" stopColor="#12333f" />
          <stop offset="100%" stopColor="#081419" />
        </linearGradient>
        <radialGradient id={`lamp-${u}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd198" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#ffb46b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`puddle-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7ad4de" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#7ad4de" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="800" height="800" fill={`url(#bg-${u})`} />
      <circle cx="190" cy="300" r="150" fill={`url(#lamp-${u})`} opacity="0.65" />
      <circle cx="190" cy="300" r="24" fill="#ffe0ad" opacity="0.82" />
      <circle cx="620" cy="270" r="110" fill={`url(#lamp-${u})`} opacity="0.32" />
      <circle cx="620" cy="270" r="14" fill="#ffcf96" opacity="0.55" />

      {/* Rain */}
      <g stroke="#bfeaf0" strokeLinecap="round">
        {drops.map((drop, index) => (
          <line
            key={index}
            x1={drop.x}
            y1={drop.y}
            x2={drop.x - drop.length * 0.34}
            y2={drop.y + drop.length}
            strokeWidth={index % 6 === 0 ? 2.2 : 1.4}
            opacity={drop.opacity}
          />
        ))}
      </g>

      {/* Rain-washed street glow */}
      <ellipse cx="400" cy="650" rx="290" ry="54" fill={`url(#puddle-${u})`} />

      {/* Two figures sharing an umbrella */}
      <g>
        <path d="M270 548 C270 452 330 398 400 398 C470 398 530 452 530 548 C504 524 472 528 450 548 C428 524 404 528 400 548 C396 528 372 524 350 548 C328 528 296 524 270 548 Z" fill="#041015" stroke="#7cd7e2" strokeOpacity="0.3" strokeWidth="1.6" />
        <path d="M400 548 V660" stroke="#041015" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M400 660 C400 672 386 676 380 664" fill="none" stroke="#041015" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="372" cy="558" r="21" fill="#041015" />
        <path d="M338 692 C340 634 350 596 372 590 C394 596 405 634 407 692 Z" fill="#041015" />
        <circle cx="434" cy="568" r="18" fill="#051318" />
        <path d="M406 692 C408 644 416 610 434 602 C452 610 462 642 465 692 Z" fill="#051318" />
        <path d="M372 604 C388 618 416 618 436 608" fill="none" stroke="#7cd7e2" strokeOpacity="0.2" strokeWidth="2" />
      </g>

      {/* Foreground rain streaks */}
      <g stroke="#d8f4f7" strokeLinecap="round" opacity="0.2">
        <line x1="160" y1="420" x2="136" y2="492" strokeWidth="1.6" />
        <line x1="642" y1="436" x2="616" y2="514" strokeWidth="1.8" />
        <line x1="86" y1="540" x2="60" y2="620" strokeWidth="1.6" />
        <line x1="720" y1="560" x2="698" y2="628" strokeWidth="1.4" />
      </g>
    </>
  );
}

function PaleBlue({ u }: { u: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`sky-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10182c" />
          <stop offset="38%" stopColor="#3e517c" />
          <stop offset="66%" stopColor="#b28a95" />
          <stop offset="82%" stopColor="#f0bd9a" />
          <stop offset="100%" stopColor="#172033" />
        </linearGradient>
        <radialGradient id={`moon-${u}`} cx="42%" cy="36%" r="70%">
          <stop offset="0%" stopColor="#fff7e8" />
          <stop offset="68%" stopColor="#ffe6cf" />
          <stop offset="100%" stopColor="#e9b7a8" />
        </radialGradient>
        <radialGradient id={`halo-${u}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe2c8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffe2c8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`far-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b4b75" />
          <stop offset="100%" stopColor="#202c49" />
        </linearGradient>
      </defs>

      <rect width="800" height="800" fill={`url(#sky-${u})`} />

      {/* Stars */}
      <g fill="#f4f1ff">
        <circle cx="142" cy="196" r="2" opacity="0.65" />
        <circle cx="242" cy="154" r="1.5" opacity="0.45" />
        <circle cx="612" cy="186" r="2" opacity="0.55" />
        <circle cx="690" cy="268" r="1.5" opacity="0.4" />
        <circle cx="318" cy="228" r="1.4" opacity="0.5" />
        <circle cx="96" cy="318" r="1.6" opacity="0.4" />
      </g>

      {/* Pale moon */}
      <circle cx="420" cy="330" r="172" fill={`url(#halo-${u})`} />
      <circle cx="420" cy="330" r="104" fill={`url(#moon-${u})`} />
      <circle cx="388" cy="304" r="13" fill="#e7b7a7" opacity="0.35" />
      <circle cx="452" cy="356" r="20" fill="#e7b7a7" opacity="0.28" />
      <circle cx="438" cy="286" r="7" fill="#e7b7a7" opacity="0.3" />

      {/* Soft clouds */}
      <ellipse cx="230" cy="410" rx="134" ry="22" fill="#d7a8ad" opacity="0.3" />
      <ellipse cx="610" cy="386" rx="112" ry="18" fill="#e7b3a8" opacity="0.28" />
      <ellipse cx="520" cy="456" rx="168" ry="20" fill="#f2c1a4" opacity="0.26" />

      {/* Birds */}
      <g fill="none" stroke="#19243d" strokeWidth="3" strokeLinecap="round">
        <path d="M548 246 C558 236 568 236 576 246 C584 236 594 236 604 246" />
        <path d="M176 272 C184 264 192 264 199 272 C206 264 214 264 222 272" opacity="0.7" />
      </g>

      {/* Hills */}
      <path d="M0 566 C116 514 226 512 336 544 C462 580 572 500 800 538 V800 H0 Z" fill={`url(#far-${u})`} />
      <path d="M0 622 C130 574 246 578 378 606 C500 632 630 584 800 604 V800 H0 Z" fill="#172238" />
      <path d="M0 692 C182 656 332 670 478 688 C598 702 692 678 800 668 V800 H0 Z" fill="#0b1220" />

      {/* Lone house with a warm window */}
      <g>
        <path d="M462 600 V532 L496 508 L530 532 V600 Z" fill="#0a111e" />
        <path d="M454 534 L496 502 L538 534" fill="none" stroke="#0a111e" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="483" y="548" width="15" height="18" rx="2" fill="#ffca88" />
        <circle cx="491" cy="557" r="28" fill="#ffbf7f" opacity="0.18" />
        <rect x="516" y="520" width="7" height="22" fill="#0a111e" />
      </g>
      {/* Pines */}
      <g fill="#0a111e">
        <path d="M330 600 L354 540 L378 600 Z" />
        <path d="M346 574 L360 534 L374 574 Z" />
        <path d="M358 602 L380 552 L402 602 Z" />
        <path d="M610 604 L636 548 L662 604 Z" />
        <path d="M634 606 L656 560 L678 606 Z" />
      </g>
    </>
  );
}

function Agni({ u }: { u: string }) {
  const sparks = [
    [246, 310, 4], [310, 236, 2.6], [486, 214, 3.4], [566, 286, 2.4],
    [196, 420, 2.2], [622, 408, 3.8], [288, 188, 2], [520, 172, 2],
    [392, 154, 2.6], [666, 512, 2.6], [136, 512, 2],
  ];

  return (
    <>
      <defs>
        <linearGradient id={`bg-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b0403" />
          <stop offset="52%" stopColor="#2e0c07" />
          <stop offset="100%" stopColor="#090302" />
        </linearGradient>
        <linearGradient id={`flame-${u}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ff4a2a" />
          <stop offset="46%" stopColor="#ff7f3f" />
          <stop offset="100%" stopColor="#ffd36e" />
        </linearGradient>
        <linearGradient id={`flame2-${u}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#b52217" />
          <stop offset="100%" stopColor="#ff9d4d" />
        </linearGradient>
        <radialGradient id={`core-${u}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff1c2" />
          <stop offset="38%" stopColor="#ffc25f" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ff6a35" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="800" height="800" fill={`url(#bg-${u})`} />
      <ellipse cx="400" cy="560" rx="360" ry="220" fill="#ff6a35" opacity="0.1" />

      {/* Flame lotus */}
      <path d="M400 640 C250 610 204 478 280 356 C282 436 312 472 342 486 C316 394 354 292 414 236 C398 328 434 392 452 444 C494 400 506 332 490 278 C584 364 598 534 470 614 C448 630 424 638 400 640 Z" fill={`url(#flame2-${u})`} opacity="0.62" />
      <path d="M400 632 C292 604 264 502 320 402 C324 464 350 498 374 510 C358 440 386 356 428 310 C416 384 444 436 456 480 C488 444 500 394 494 348 C560 424 548 558 452 616 C434 628 416 632 400 632 Z" fill={`url(#flame-${u})`} />
      <path d="M400 624 C340 604 326 536 360 478 C364 516 380 538 394 544 C384 496 402 446 426 414 C420 458 438 492 446 522 C466 496 476 462 474 430 C510 482 500 558 436 608 C424 618 412 622 400 624 Z" fill="#ffe5a4" opacity="0.86" />
      <ellipse cx="400" cy="560" rx="120" ry="86" fill={`url(#core-${u})`} />

      {sparks.map(([cx, cy, r], index) => (
        <circle key={index} cx={cx} cy={cy} r={r} fill="#ffc56f" opacity={0.3 + (index % 4) * 0.14} />
      ))}

      <path d="M0 664 C140 634 270 674 400 664 C540 654 662 626 800 654 V800 H0 Z" fill="#070302" />
      <path d="M0 664 C140 634 270 674 400 664 C540 654 662 626 800 654" fill="none" stroke="#ff8b4a" strokeWidth="2.5" opacity="0.35" />
    </>
  );
}

function Silsila({ u }: { u: string }) {
  const lights = Array.from({ length: 11 }).map((_, index) => {
    const x = 100 + index * 60;
    const curve = Math.sin((index / 10) * Math.PI) * 36;
    return { x, y: 236 + curve };
  });

  return (
    <>
      <defs>
        <linearGradient id={`bg-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#26101d" />
          <stop offset="44%" stopColor="#7c3047" />
          <stop offset="72%" stopColor="#e28f77" />
          <stop offset="100%" stopColor="#ffd0a5" />
        </linearGradient>
        <radialGradient id={`sun-${u}`} cx="44%" cy="42%" r="64%">
          <stop offset="0%" stopColor="#fff2d6" />
          <stop offset="56%" stopColor="#ffd09d" />
          <stop offset="100%" stopColor="#ff967c" />
        </radialGradient>
        <linearGradient id={`orb-${u}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9a9e" />
          <stop offset="100%" stopColor="#d64c6a" />
        </linearGradient>
        <linearGradient id={`ground-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a1c2d" />
          <stop offset="100%" stopColor="#1a0912" />
        </linearGradient>
      </defs>

      <rect width="800" height="800" fill={`url(#bg-${u})`} />
      <circle cx="378" cy="372" r="186" fill="#ffbc8f" opacity="0.16" />
      <circle cx="378" cy="376" r="128" fill={`url(#sun-${u})`} />
      <circle cx="452" cy="360" r="108" fill={`url(#orb-${u})`} opacity="0.88" />
      <circle cx="452" cy="360" r="108" fill="none" stroke="#ffe1c4" strokeWidth="2" opacity="0.45" />

      {/* Fairy-light garland */}
      <g>
        <path d="M92 252 C240 210 560 210 708 252" fill="none" stroke="#ffe3d0" strokeWidth="1.6" opacity="0.35" />
        {lights.map((light, index) => (
          <g key={index}>
            <circle cx={light.x} cy={light.y} r="13" fill="#ffe1a8" opacity="0.2" />
            <circle cx={light.x} cy={light.y} r="4.4" fill="#fff0c8" opacity="0.95" />
          </g>
        ))}
      </g>

      {/* Birds */}
      <g fill="none" stroke="#4a1a2c" strokeWidth="3.2" strokeLinecap="round" opacity="0.75">
        <path d="M556 440 C566 430 576 430 584 440 C592 430 602 430 612 440" />
        <path d="M186 468 C194 460 202 460 209 468 C216 460 224 460 232 468" opacity="0.7" />
      </g>

      {/* Celebration skyline */}
      <path d="M0 590 C120 568 240 580 398 584 C556 588 668 562 800 584 V800 H0 Z" fill={`url(#ground-${u})`} />
      <g fill="#2a0e1c">
        <path d="M118 590 V552 C118 530 144 520 160 536 C176 520 202 530 202 552 V590 Z" />
        <rect x="156" y="484" width="8" height="44" rx="4" />
        <circle cx="160" cy="482" r="7" />
        <path d="M578 590 V560 C578 540 600 532 612 546 C624 532 646 540 646 560 V590 Z" />
        <rect x="608" y="498" width="8" height="44" rx="4" />
        <circle cx="612" cy="496" r="6" />
        <path d="M300 590 L334 544 L368 590 Z" />
        <path d="M456 590 L486 552 L516 590 Z" />
      </g>
      <ellipse cx="420" cy="640" rx="260" ry="32" fill="#ffbd8c" opacity="0.16" />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Ready-made poster card cover                                              */
/* -------------------------------------------------------------------------- */

type PosterCoverProps = {
  item: CatalogTitle;
  className?: string;
};

/**
 * Artwork + editorial cover typography. Used in the catalog grid and detail view.
 * Sizing is container-relative so it stays proportional everywhere.
 */
export function PosterCover({ item, className = "" }: PosterCoverProps) {
  return (
    <div className={`poster-cover ${className}`.trim()}>
      <PosterBackdrop theme={item.theme} />
      <div className="poster-cover-shade" aria-hidden="true" />
      <div className="poster-cover-top">
        <span className="poster-cover-badge">{item.badge}</span>
        <span className="poster-cover-rating">
          <Star size={11} strokeWidth={2.6} aria-hidden="true" />
          {item.rating}
        </span>
      </div>
      <div className="poster-cover-body">
        <span className="poster-cover-kicker">
          {item.genre} · {item.year}
        </span>
        <h3 className="poster-cover-title">{item.title}</h3>
        <div className="poster-cover-meta">
          <span>{item.duration}</span>
          <span className="poster-cover-dot" aria-hidden="true" />
          <span>{item.quality}</span>
        </div>
      </div>
    </div>
  );
}

# Veda — Every story. Every screen.

The official multi-page marketing site for **Veda**, a premium, private streaming app for movies, series, live TV and your personal library — on Android, Android TV, the web and desktop.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Framer Motion**, **lucide-react**, **react-icons** and hand-written CSS (no UI framework, no external images or CDNs). Every poster, device mockup and illustration is original SVG/CSS artwork drawn in code, with the white layered Veda emblem as the single local PNG icon.

## Pages

Every navigation item opens a dedicated page — the site is a real multi-page experience, not a single scroll.

| Route | What it is |
| --- | --- |
| `/` | Home: hero with interactive TV + phone player, brand marquee, feature bento, catalog preview, download strip, page directory, FAQ, docs teaser, support |
| `/features` | All six Veda pillars (Streaming, Privacy, Cast, Plugins, Downloads, Community) with links to detail pages |
| `/features/[slug]` | Six statically generated feature deep-dives (privacy, streaming, cast, plugins, downloads, community) |
| `/web-app` | **Interactive Veda Web App**: Home, Search, My List, Downloads and Settings views, detail sheet and fullscreen player, all saved locally in the browser |
| `/download` | Download hub: device detection, every platform build, tabbed install walkthroughs, requirements and download FAQ |
| `/cast` | Cast to TV: live interactive cast demo, three-step flow, compatibility grid, Veda Cast receiver band and casting FAQ |
| `/cast/receiver` | TV receiver pairing preview with a copyable / refreshable pairing code and pairing walkthrough |
| `/guide` | Searchable, filterable guide explorer with 6 topics, 15 chapters and quick-help routes |
| `/guide/[slug]` | Fifteen statically generated chapters with sticky table of contents, steps, code snippets, tips, prev/next pager and related chapters |
| `/changelog` | Release feed with channel filters, release history, stable/beta channel cards |
| `/donate` | Tier-based donation panel, "where it goes" allocation bars and donation FAQ |
| `/community` | Stats band, six ways to contribute, community values, Beta checklist, contact channels + validated contact form and community FAQ |
| `/privacy`, `/terms` | Legal pages |
| `/docs` | Permanent redirect to `/guide` |

Plus generated `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, Open Graph / Twitter images and a custom 404 page.

## Highlights

- **Cinema-grade hero** with an interactive TV + phone preview: auto-advancing playlist, play/pause, seek, ±10s skip, subtitles, audio tracks and quality toggles.
- **Multi-page navigation** — sticky single-bar header (desktop) and focus-trapped mobile drawer, full multi-page sitemap footer.
- **Built-in Web App** at `/web-app`: a working client app shell with persistent `localStorage` state, watch progress, downloads queue, settings and a fullscreen player.
- **Honest links everywhere** through `SmartLink`: unconfigured product URLs show a friendly toast instead of pointing to a broken URL.
- **Interactive tools on every page**: guide explorer search/filter, changelog filtering, donation amount selector, cast demo with phone remote, TV receiver pairing code, contact form validation, share/copy-link fallbacks.
- **Accessible & responsive**: skip link, keyboard-friendly drawer/modal/sheets, ARIA states, reduced-motion support, semantic landmarks and visible focus states.
- **SEO ready**: per-page metadata + canonicals, Open Graph + Twitter cards generated at build time, JSON-LD, web manifest, robots.txt, sitemap.xml and PNG favicon / app icons.
- **13 original fictional catalog titles** drawn as inline SVG artwork (no external image assets).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run typecheck   # TypeScript
npm run lint        # ESLint
npm run build       # Production build (42 static routes)
npm run start       # Serve the production build
```

## Make it yours

Everything is plain, typed data — no CMS needed.

| What to change | Where |
| --- | --- |
| App name, site identity, links, navigation | `src/config/site.ts` |
| Latest release version, date, APK size and pinned APK fallback | `src/config/release.ts` (currently `v5.6.1` · `Astra-5.6.1.apk` · 56.9 MB) |
| Primary and drawer navigation | `primaryNav`, `secondaryNav` in `src/config/site.ts` |
| Catalog titles, features, home FAQs, quick-start facts | `src/data/content.ts` |
| Feature detail pages | `src/data/features.ts` |
| Download options, install guides, requirements, download FAQ | `src/data/downloads.ts` |
| Release history / changelog (mirrors GitHub Releases) | `src/data/releases.ts` |
| Guide categories, chapters, steps, code blocks | `src/data/guide.ts` |
| Casting steps, compatibility, receiver notes, cast FAQ | `src/data/cast.ts` |
| Stats, values, ways to help, contact FAQ | `src/data/community.ts` |
| Donation tiers, allocation split, donate FAQ | `src/data/donate.ts` |
| Privacy Policy and Terms copy | `src/data/legal.ts` |
| Colours, fonts, spacing tokens | `src/app/globals.css` (`:root`) |
| Page layout styles | `src/app/styles/{hero,sections,modal,content,pages,hub,webapp}.css` |
| App emblem / favicon / PWA icons | `src/app/icon.png`, `src/app/apple-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png` |

Poster artwork themes live in `src/components/art/PosterArt.tsx`; each catalog title maps to an original inline-SVG scene.

> The catalog titles, posters and descriptions are fictional samples created for the interface preview. Swap them for your real catalog whenever you are ready.

## Environment variables

Copy `.env.example` to `.env.local`. Every variable is optional — when a URL is empty, the matching button degrades honestly with a friendly toast, an on-page fallback or a guide link instead of 404ing.

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, robots, Open Graph (falls back to Vercel env, then localhost) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Footer, community contact channel and contact form target (hidden when empty) |
| `NEXT_PUBLIC_VEDA_WEB_URL` | External web app link (falls back to the built-in `/web-app` page) |
| `NEXT_PUBLIC_VEDA_APK_URL` | Android / Android TV universal APK. When empty, `/api/download/apk` resolves the latest `.apk` from GitHub Releases (`vexo-org/Astra-app`) and redirects straight to it, so tapping "Download APK" starts the download immediately |
| `NEXT_PUBLIC_VEDA_APK_TV_URL` | Dedicated Android TV / Google TV / Fire TV APK (falls back to the universal APK above) |
| `NEXT_PUBLIC_VEDA_PLAY_STORE_URL` | Google Play listing |
| `NEXT_PUBLIC_VEDA_WINDOWS_URL` | Windows x64 build |
| `NEXT_PUBLIC_VEDA_WINDOWS_ARM_URL` | Windows ARM64 build |
| `NEXT_PUBLIC_VEDA_MACOS_URL` | macOS build |
| `NEXT_PUBLIC_VEDA_LINUX_URL` | Linux build |
| `NEXT_PUBLIC_VEDA_GITHUB_URL` | Header GitHub action, footer, community channels and contribute card (defaults to `https://github.com/vexo-org/Astra-app`) |
| `NEXT_PUBLIC_VEDA_COMMUNITY_URL` | Community chat / Discord buttons and contact channel (defaults to `https://discord.com/invite/CCfespQrD`) |
| `NEXT_PUBLIC_VEDA_DONATE_URL` | Primary donation checkout (donate panel) |
| `NEXT_PUBLIC_VEDA_SUPPORT_URL` | "Buy me a coffee" support link (defaults to `https://buymeacoffee.com/akashsharma123`) |
| `GITHUB_TOKEN` | Optional server-side token for `/api/download/apk` (raises GitHub API limit from 60 to 5,000 requests/hour; no scopes needed) |

### Release version and changelog

The release labels shown across the site come from `src/config/release.ts` — currently the newest GitHub release, **v5.6.1** (`Astra-5.6.1.apk`, 56.9 MB, released December 10, 2026). `src/data/releases.ts` mirrors the notes published on GitHub for `v5.6.1`, `v5.6.0` and `v5.5.2`.

Tapping **Download APK** resolves the newest GitHub release automatically through `/api/download/apk`, so future APK files need no code change. When you publish a new release on GitHub, update `src/config/release.ts` (version, asset name, size, date) and add its notes to `src/data/releases.ts` so the static labels and changelog stay in sync with the download.

### Automatic APK download

The "Download APK" buttons never need a manually updated file link. They point to `/api/download/apk` (unless `NEXT_PUBLIC_VEDA_APK_URL` overrides it), which:

1. asks GitHub for the latest release of `vexo-org/Astra-app` (cached for 15 minutes, with a pinned fallback to `v5.6.1` from `src/config/release.ts` if the API is unreachable or rate-limited),
2. prefers a universal `.apk` asset when a release ships several variants,
3. responds with a `302` redirect straight to the GitHub asset, which sends `Content-Disposition: attachment`, so the browser downloads the APK immediately while staying on the page.

## Project structure

```
src/
  app/
    layout.tsx              Fonts, metadata, JSON-LD, header/footer shell, CSS imports
    page.tsx                Home page composition
    globals.css             Design tokens, base, header, footer, buttons, toast
    styles/                 hero, sections, modal, content, pages, hub, webapp
    features/               /features + /features/[slug] (6 detail pages)
    web-app/page.tsx        Interactive Web App page
    download/page.tsx       Download hub, install guides, requirements, FAQ
    cast/                   /cast + /cast/receiver
    guide/                  /guide + /guide/[slug] (15 chapters)
    docs/page.tsx           Permanent redirect → /guide
    changelog/page.tsx      Release feed + channels
    donate/page.tsx         Donation panel + allocation + FAQ
    community/page.tsx      Ways to help, values, contact, FAQ
    privacy/, terms/        Legal pages
    api/download/apk/       Redirects straight to the latest GitHub release APK
    opengraph-image.tsx, twitter-image.tsx, manifest.ts, robots.ts, sitemap.ts
    icon.png, apple-icon.png, not-found.tsx
  components/
    art/                    VedaMark, FeatureVisual, PosterArt (PosterCover, PosterBackdrop)
    cast/                   CastDemo (interactive TV + phone remote), ReceiverPairing
    community/              ContactForm
    donate/                 DonatePanel
    download/               DownloadHub, InstallGuides, PlatformGlyph
    guide/                  GuideExplorer, GuideBlocks, CodeBlock, ChangelogFeed, category-icons
    hero/                   Hero, HeroStage
    layout/                 Header, Footer, PageHero, LegalPage, Toast
    sections/               BrandMarquee, Features, Showcase, ShowModal, Download,
                            ExplorePages, Faq, DocsTeaser, Support, CtaBand,
                            FaqAccordion, ShareButton
    ui/                     Reveal, SmartLink
    webapp/                 WebApp app shell (views, detail sheet, fullscreen player)
  config/
    site.ts                 Editable site identity, links, navigation
    release.ts              Latest GitHub release facts + pinned APK fallback
  data/                     content, features, downloads, releases, guide, cast,
                            community, donate, legal
  lib/                      events, og-image, github-release, use-safe-reduced-motion,
                            webapp-store
public/
  icon-192.png, icon-512.png            Transparent white Veda emblem used by the web manifest, brand mark and social card
  icon-maskable-512.png                 Maskable PWA icon with safe-zone padding & dark tile
```

## Deploying

1. Push the project to GitHub and import it into Vercel (or run `npm run build && npm run start` on any Node host).
2. Set `NEXT_PUBLIC_SITE_URL` and whichever product links you have in the project's environment variables.
3. Deploy — `robots.txt`, `sitemap.xml`, the web manifest and social images are generated automatically.

### A note on content

Veda is presented as a player and library for content you own or are authorised to access. Keep that positioning, and your legal pages, accurate to what your real app does before launch.

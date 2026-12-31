import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import "./styles/hero.css";
import "./styles/sections.css";
import "./styles/modal.css";
import "./styles/content.css";
import "./styles/pages.css";
import "./styles/hub.css";
import "./styles/webapp.css";
import "./styles/color-pass.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ToastProvider } from "@/components/layout/Toast";
import { getSiteUrl, hasPublicSiteUrl, siteConfig } from "@/config/site";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = getSiteUrl();
const isPublicSite = hasPublicSiteUrl();

const title = "Veda — Every story. Every screen.";
const description = siteConfig.description;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Veda",
  },
  description,
  applicationName: "Veda",
  authors: [{ name: "Veda" }],
  creator: "Veda",
  publisher: "Veda",
  keywords: [
    "Veda",
    "Veda streaming app",
    "free streaming app",
    "stream movies and series",
    "live TV app",
    "Android TV streaming",
    "cast to TV",
    "offline downloads",
    "private media player",
    "premium streaming experience",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: isPublicSite ? "/" : undefined,
    siteName: "Veda",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "entertainment",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
  themeColor: "#17181a",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en",
      sameAs: [siteConfig.links.community, siteConfig.links.github],
      ...(isPublicSite ? { url: siteUrl } : {}),
    },
    {
      "@type": "SoftwareApplication",
      name: siteConfig.name,
      applicationCategory: "EntertainmentApplication",
      operatingSystem: "Android, Android TV, Web, Windows, macOS, Linux",
      softwareVersion: siteConfig.release.version,
      description: siteConfig.description,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      ...(isPublicSite ? { url: siteUrl } : {}),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${manrope.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <ToastProvider>
          <Header />
          <main id="main-content" className="site-main">
            {children}
          </main>
          <Footer />
        </ToastProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Hero } from "@/components/hero/Hero";
import { BrandMarquee } from "@/components/sections/BrandMarquee";
import { DocsTeaser } from "@/components/sections/DocsTeaser";
import { Download } from "@/components/sections/Download";
import { ExplorePages } from "@/components/sections/ExplorePages";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { Showcase } from "@/components/sections/Showcase";
import { Support } from "@/components/sections/Support";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandMarquee />
      <Features />
      <Showcase />
      <Download />
      <ExplorePages />
      <Faq />
      <DocsTeaser />
      <Support />
    </>
  );
}

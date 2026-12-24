import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/site";
import { featureDetails } from "@/data/features";
import { guideChapters } from "@/data/guide";

type SitemapEntry = {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
};

const staticRoutes: SitemapEntry[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/features", priority: 0.9, changeFrequency: "monthly" },
  { path: "/web-app", priority: 0.9, changeFrequency: "monthly" },
  { path: "/download", priority: 0.9, changeFrequency: "weekly" },
  { path: "/cast", priority: 0.8, changeFrequency: "monthly" },
  { path: "/cast/receiver", priority: 0.6, changeFrequency: "monthly" },
  { path: "/guide", priority: 0.8, changeFrequency: "monthly" },
  { path: "/changelog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/community", priority: 0.6, changeFrequency: "monthly" },
  { path: "/donate", priority: 0.5, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();
  const featureRoutes: SitemapEntry[] = featureDetails.map((feature) => ({
    path: `/features/${feature.id}`,
    priority: 0.75,
    changeFrequency: "monthly",
  }));
  const guideRoutes: SitemapEntry[] = guideChapters.map((chapter) => ({
    path: `/guide/${chapter.slug}`,
    priority: 0.65,
    changeFrequency: "monthly",
  }));

  return [...staticRoutes, ...featureRoutes, ...guideRoutes].map((route) => ({
    url: `${siteUrl}${route.path === "/" ? "/" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}

import type { MetadataRoute } from "next";
import { SITE } from "../config/site";
import { FLAGS } from "../config/flags";
import { caseSlugs } from "./cases/case-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE.url}/cases`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/digital-dentures`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/send-a-case`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    ...(FLAGS.SHOW_TERMS ? [{ url: `${SITE.url}/terms`, changeFrequency: "yearly" as const, priority: 0.3 }] : []),
    ...(FLAGS.SHOW_SPANISH
      ? [
          { url: `${SITE.url}/es`, changeFrequency: "weekly" as const, priority: 0.7 },
          { url: `${SITE.url}/es/send-a-case`, changeFrequency: "monthly" as const, priority: 0.6 },
        ]
      : []),
  ];

  const caseRoutes: MetadataRoute.Sitemap = caseSlugs.map((slug) => ({
    url: `${SITE.url}/cases/${slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...caseRoutes];
}

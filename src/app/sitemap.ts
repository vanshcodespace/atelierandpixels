import type { MetadataRoute } from "next";
import { CONCEPT_PROJECTS } from "@/data/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://atelierandpixels.com";

  const demoRoutes = CONCEPT_PROJECTS.map((project) => ({
    url: `${baseUrl}/demos/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...demoRoutes,
  ];
}

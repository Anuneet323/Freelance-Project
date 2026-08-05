import type { MetadataRoute } from "next";
import { dataService } from "@/lib/dataService";

export const revalidate = 3600; // Cache sitemap for 1 hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://sarmishthasingh.com";

  // Base public pages
  const staticRoutes = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 1.0 },
    { url: `${baseUrl}/projects`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.9 },
    { url: `${baseUrl}/philosophy`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/writing`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
  ];

  try {
    // Dynamic project routes
    const projects = await dataService.getProjects();
    const projectRoutes = projects
      .filter((p: any) => p.published)
      .map((p: any) => ({
        url: `${baseUrl}/projects/${p.slug}`,
        lastModified: p.updatedAt || p.createdAt ? new Date(p.updatedAt || p.createdAt) : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }));

    // Dynamic journal routes
    const articles = await dataService.getArticles();
    const articleRoutes = articles
      .filter((a: any) => a.published)
      .map((a: any) => ({
        url: `${baseUrl}/writing/${a.slug}`,
        lastModified: a.updatedAt || a.createdAt ? new Date(a.updatedAt || a.createdAt) : new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));

    return [...staticRoutes, ...projectRoutes, ...articleRoutes];
  } catch (e) {
    console.error("Failed to build dynamic sitemap routes, returning static only:", e);
    return staticRoutes;
  }
}

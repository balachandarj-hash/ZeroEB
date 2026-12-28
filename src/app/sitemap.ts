import type { MetadataRoute } from "next"
import { areas, posts } from "@/lib/content"
import { priorityAreas, site } from "@/lib/site"

export const dynamic = "force-static"

const prioritySet = new Set<string>(priorityAreas)

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const staticRoutes: Array<{ path: string; priority: number }> = [
    { path: "", priority: 1.0 },
    { path: "/solar-subsidy-chennai", priority: 0.95 },
    { path: "/solar-installation-chennai", priority: 0.95 },
    { path: "/services", priority: 0.85 },
    { path: "/quote", priority: 0.85 },
    { path: "/panel-cleaning", priority: 0.8 },
    { path: "/installation-services", priority: 0.75 },
    { path: "/our-work", priority: 0.75 },
    { path: "/areas", priority: 0.75 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.7 },
    { path: "/blog", priority: 0.7 },
    { path: "/videos", priority: 0.65 },
  ]
  return [
    ...staticRoutes.map(({ path, priority }) => ({
      url: path ? `${site.url}${path}/` : `${site.url}/`,
      lastModified: now,
      changeFrequency: path === "" || path === "/solar-installation-chennai" ? ("weekly" as const) : ("monthly" as const),
      priority,
    })),
    ...areas.map((area) => ({
      url: `${site.url}/areas/${area.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: area.slug === "madipakkam" ? 0.95 : prioritySet.has(area.slug) ? 0.8 : 0.5,
    })),
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}

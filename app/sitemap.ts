import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { choosers, courses, events, programs } from "@/lib/courses";

// A home (catálogo das pós) e uma entrada por LP, por página de escolha e por evento (listas em lib/courses.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    ...[...courses, ...choosers, ...events, ...programs].map((c) => ({
      url: `${SITE_URL}/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 1,
    })),
  ];
}

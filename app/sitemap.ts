import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { choosers, courses, events } from "@/lib/courses";

// Uma entrada por LP, por página de escolha e por evento (listas em lib/courses.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  return [...courses, ...choosers, ...events].map((c) => ({
    url: `${SITE_URL}/${c.slug}`,
    changeFrequency: "weekly",
    priority: 1,
  }));
}

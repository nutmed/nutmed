import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { choosers, courses } from "@/lib/courses";

// Uma entrada por LP e por página de escolha (listas em lib/courses.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  return [...courses, ...choosers].map((c) => ({
    url: `${SITE_URL}/${c.slug}`,
    changeFrequency: "weekly",
    priority: 1,
  }));
}

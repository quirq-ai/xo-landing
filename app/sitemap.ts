import type { MetadataRoute } from "next";
import { PRESS } from "@/lib/press";
import { SITE_URL } from "@/lib/site-identity";

export default function sitemap(): MetadataRoute.Sitemap {
  // The initial sitemap covers the entity and its public research entry point.
  // Runtime blog records and interactive tools have their own discovery paths.
  const press = PRESS.map((note) => `/press/${note.slug}`);
  return ["/", "/about", "/whitepaper", "/press", ...press].map((path) => ({ url: `${SITE_URL}${path}` }));
}

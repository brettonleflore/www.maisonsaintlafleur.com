import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/the-house", "/guide", "/book"];
  return routes.map((route) => ({
    url: `${site.domain}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/guide" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.7,
  }));
}

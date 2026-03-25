import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const routes = ["", "/about", "/experience", "/projects", "/contact", "/resume"];

  return routes.map((path) => ({
    url: `${base}${path === "" ? "/" : path}`,
    lastModified: new Date(),
  }));
}

import type { MetadataRoute } from "next";
import { brandConfig } from "@/lib/config/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = brandConfig.siteUrl.replace(/\/$/, "");
  const routes = [
    "",
    "/about",
    "/services",
    "/contact",
    ...brandConfig.demoRoutes.map((demo) => demo.href),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/demos/") ? 0.8 : 0.7,
  }));
}

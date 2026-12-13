import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/seo";
import { BLOG_POSTS, PRODUCTS, PROJECTS, SERVICES, TEAM_MEMBERS } from "./lib/mistri-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticPaths = [
    "",
    "/about",
    "/about-2",
    "/services",
    "/portfolio",
    "/team",
    "/shop",
    "/cart",
    "/checkout",
    "/blog",
    "/contact",
    "/faq",
  ];

  const dynamicPaths = [
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...PROJECTS.map((p) => `/portfolio/${p.slug}`),
    ...TEAM_MEMBERS.map((m) => `/team/${m.slug}`),
    ...PRODUCTS.map((p) => `/shop/${p.slug}`),
    ...BLOG_POSTS.map((b) => `/blog/${b.slug}`),
  ];

  return [...staticPaths, ...dynamicPaths].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : 0.8,
  }));
}

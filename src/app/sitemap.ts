import type {MetadataRoute} from "next";
import {getAllBuildPages, getAllClassPages, getAllEntityPages} from "@/lib/content";
import {SITE_URL} from "@/lib/constants";

const staticRoutes = [
  "",
  "/beginner-guide",
  "/classes",
  "/classes/tier-list",
  "/weapons",
  "/builds",
  "/maps",
  "/bosses",
  "/resources",
  "/faq",
  "/news",
  "/news/launch-tracking",
  "/news/patch-notes",
  "/news/tracing-the-trail",
  "/news/the-way-out",
  "/news/digging-deeper"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entityRoutes = [
    ...getAllClassPages().map((page) => `/classes/${page.slug}`),
    ...getAllEntityPages("weapon").map((page) => `/weapons/${page.slug}`),
    ...getAllBuildPages().map((page) => `/builds/${page.slug}`),
    ...getAllEntityPages("map").map((page) => `/maps/${page.slug}`),
    ...getAllEntityPages("boss").map((page) => `/bosses/${page.slug}`),
    ...getAllEntityPages("resource").map((page) => `/resources/${page.slug}`)
  ];

  return [...staticRoutes, ...entityRoutes].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date("2026-06-23"),
    changeFrequency: path === "" || path === "/news" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.split("/").length <= 2 ? 0.8 : 0.6
  }));
}

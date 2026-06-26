import {buildPages} from "@/content/builds";
import {entityPages} from "@/content/entities/database";
import {classPages} from "@/content/entities/classes";
import {categoryHubs} from "@/content/hubs/categories";
import {homeHub} from "@/content/hubs/home";
import {guidePages} from "@/content/guides";
import {siteFaqs} from "@/content/faq";

export function getHomePage() {
  return homeHub;
}

export function getCategoryHub(slug: string) {
  return categoryHubs[slug];
}

export function getGuidePage(slug: string) {
  return guidePages[slug];
}

export function getClassPage(slug: string) {
  return classPages.find((page) => page.slug === slug);
}

export function getEntityPage(type: "weapon" | "boss" | "map" | "resource", slug: string) {
  return entityPages.find((page) => page.type === type && page.slug === slug);
}

export function getBuildPage(slug: string) {
  return buildPages.find((page) => page.slug === slug);
}

export function getAllClassPages() {
  return classPages;
}

export function getAllEntityPages(type: "weapon" | "boss" | "map" | "resource") {
  return entityPages.filter((page) => page.type === type);
}

export function getAllBuildPages() {
  return buildPages;
}

export function getFaqPage() {
  return {
    slug: "faq",
    locale: "en" as const,
    title: "Mistfall Hunter FAQ",
    summary:
      "Answers to common Mistfall Hunter questions about classes, solo play, extraction, builds, resources, maps, and bosses.",
    firstScreenAnswer:
      "This FAQ answers practical Mistfall Hunter questions and links back to the relevant guide, class, build, map, boss, or resource page.",
    sections: [
      {
        heading: "Common Questions",
        body:
          "Use this page when you need a direct answer before choosing a class, risking a build, entering a map, or planning an extraction run."
      }
    ],
    relatedLinks: [
      {label: "Beginner Guide", href: "/beginner-guide"},
      {label: "Classes", href: "/classes"},
      {label: "Builds", href: "/builds"}
    ],
    faqs: siteFaqs,
    seo: {
      title: "Mistfall Hunter FAQ — Answers to Classes, Builds, Solo Play, Extraction & More (2026)",
      description:
        "Comprehensive FAQ answering the most common Mistfall Hunter questions: best beginner class, best solo class, best builds, how extraction works, weapon choices, affix priorities, boss strategies, and farming routes. Updated June 2026.",
      canonicalPath: "/faq",
      keywords: ["Mistfall Hunter FAQ", "Mistfall Hunter questions", "Mistfall Hunter guide", "Mistfall Hunter help", "Mistfall Hunter beginner questions"]
    }
  };
}

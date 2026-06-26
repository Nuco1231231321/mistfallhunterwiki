import {SITE_NAME, SITE_URL} from "@/lib/constants";
import {absoluteUrl} from "@/lib/seo";
import type {BreadcrumbItem, FaqItem, ImageAsset, SeoMeta} from "@/lib/types";

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: "The most comprehensive Mistfall Hunter wiki with class guides, builds, tier lists, weapon stats, map routes, boss strategies, and beginner extraction tips.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description: "Independent Mistfall Hunter wiki providing data-driven guides for classes, builds, weapons, maps, bosses, and extraction mechanics.",
    sameAs: [
      "https://github.com/mistfallhunterwiki"
    ]
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.labelKey,
      item: absoluteUrl(item.href)
    }))
  };
}

export function faqSchema(faqs?: FaqItem[]) {
  if (!faqs?.length) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function articleSchema(seo: SeoMeta, headline: string, path: string, image?: ImageAsset, datePublished?: string, dateModified?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description: seo.description,
    mainEntityOfPage: absoluteUrl(path),
    image: image ? [image.src] : undefined,
    datePublished: datePublished || "2026-06-23",
    dateModified: dateModified || "2026-06-26",
    author: {
      "@type": "Organization",
      name: SITE_NAME
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL
    }
  };
}

export function howToSchema(name: string, description: string, steps: {name: string; text: string}[], image?: ImageAsset) {
  if (!steps.length) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    image: image ? image.src : undefined,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text
    }))
  };
}

export function itemListSchema(name: string, description: string, items: {name: string; url: string; position: number}[], image?: ImageAsset) {
  if (!items.length) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    description,
    image: image ? image.src : undefined,
    numberOfItems: items.length,
    itemListElement: items.map((item) => ({
      "@type": "ListItem",
      position: item.position,
      name: item.name,
      url: item.url
    }))
  };
}

export function imageObjectSchema(image?: ImageAsset) {
  if (!image) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: image.src,
    description: image.alt,
    creditText: image.credit,
    acquireLicensePage: image.sourceUrl,
    license: image.sourceUrl
  };
}

export function techArticleSchema(seo: SeoMeta, headline: string, path: string, topics: string[], image?: ImageAsset) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline,
    description: seo.description,
    mainEntityOfPage: absoluteUrl(path),
    image: image ? [image.src] : undefined,
    about: topics.map((t) => ({name: t})),
    author: {
      "@type": "Organization",
      name: SITE_NAME
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL
    },
    proficiencyLevel: "Beginner"
  };
}

import {SITE_NAME, SITE_URL} from "@/lib/constants";
import {absoluteUrl} from "@/lib/seo";
import type {BreadcrumbItem, FaqItem, ImageAsset, SeoMeta} from "@/lib/types";

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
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

export function articleSchema(seo: SeoMeta, headline: string, path: string, image?: ImageAsset) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description: seo.description,
    mainEntityOfPage: absoluteUrl(path),
    image: image ? [image.src] : undefined,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL
    }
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
    acquireLicensePage: image.sourceUrl
  };
}

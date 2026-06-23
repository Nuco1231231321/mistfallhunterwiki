import type {Metadata} from "next";
import {SITE_NAME, SITE_URL} from "@/lib/constants";
import type {ImageAsset, SeoMeta} from "@/lib/types";
import {normalizePath} from "@/lib/routes";

export function absoluteUrl(path: string) {
  return new URL(normalizePath(path), SITE_URL).toString();
}

export function buildMetadata(seo: SeoMeta, image?: ImageAsset): Metadata {
  const canonical = absoluteUrl(seo.canonicalPath);
  const images = image
    ? [
        {
          url: image.src,
          alt: image.alt
        }
      ]
    : undefined;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical,
      languages: {
        en: canonical,
        "x-default": canonical
      }
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
      images
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: image ? [image.src] : undefined
    },
    robots: seo.noindex
      ? {
          index: false,
          follow: false
        }
      : {
          index: true,
          follow: true
        }
  };
}

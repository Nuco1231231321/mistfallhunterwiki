import {ArticleGuideTemplate} from "@/components/templates/ArticleGuideTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getFaqPage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema, itemListSchema} from "@/lib/schema";

const page = getFaqPage();

export const metadata = buildMetadata(page.seo);

export default function FaqPage() {
  return (
    <>
      <ArticleGuideTemplate page={page} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "FAQ", href: "/faq"}])} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={articleSchema(page.seo, page.title, "/faq", undefined, "2026-06-23", "2026-06-26")} />
      <JsonLd data={itemListSchema(
        "Mistfall Hunter Frequently Asked Questions",
        "Comprehensive FAQ covering classes, builds, solo play, extraction, weapons, resources, maps, and bosses in Mistfall Hunter.",
        page.faqs?.map((faq, i) => ({
          name: faq.question,
          url: `https://mistfallhunterwiki.online/faq#${faq.question.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
          position: i + 1
        })) || []
      )} />
    </>
  );
}

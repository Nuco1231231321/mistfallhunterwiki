import {ArticleGuideTemplate} from "@/components/templates/ArticleGuideTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getGuidePage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema} from "@/lib/schema";

const page = getGuidePage("beginner-guide");

if (!page) {
  throw new Error("Beginner guide content is missing");
}

export const metadata = buildMetadata(page.seo, page.heroImage);

export default function BeginnerGuidePage() {
  return (
    <>
      <ArticleGuideTemplate page={page} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Beginner Guide", href: "/beginner-guide"}])} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={articleSchema(page.seo, page.title, "/beginner-guide", page.heroImage)} />
    </>
  );
}

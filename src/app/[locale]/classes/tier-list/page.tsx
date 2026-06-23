import {ArticleGuideTemplate} from "@/components/templates/ArticleGuideTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getGuidePage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema} from "@/lib/schema";

const page = getGuidePage("classes-tier-list");

if (!page) {
  throw new Error("Tier list content is missing");
}

export const metadata = buildMetadata(page.seo);

export default function ClassTierListPage() {
  return (
    <>
      <ArticleGuideTemplate page={page} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Classes", href: "/classes"}, {labelKey: "Tier List", href: "/classes/tier-list"}])} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={articleSchema(page.seo, page.title, "/classes/tier-list")} />
    </>
  );
}

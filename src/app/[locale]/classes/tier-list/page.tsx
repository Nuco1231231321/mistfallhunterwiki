import {ArticleGuideTemplate} from "@/components/templates/ArticleGuideTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getGuidePage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema, itemListSchema} from "@/lib/schema";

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
      <JsonLd data={articleSchema(page.seo, page.title, "/classes/tier-list", undefined, page.updatedAt, page.updatedAt)} />
      <JsonLd data={itemListSchema(
        "Mistfall Hunter Class Tier List - All Classes Ranked",
        "Comprehensive tier list ranking all Mistfall Hunter classes for PvE, PvP, solo, and team play based on June 2026 Open Beta data.",
        [
          {name: "Sorcerer - S Tier - Highest All-Around Upside", url: "https://mistfallhunterwiki.online/classes/sorcerer", position: 1},
          {name: "Shadowstrix - A Tier - Strong PvP Pressure", url: "https://mistfallhunterwiki.online/classes/shadowstrix", position: 2},
          {name: "Withered Knight - B Tier - Promising Heavy Fighter", url: "https://mistfallhunterwiki.online/classes/withered-knight", position: 3},
          {name: "Mercenary - B Tier - Safest Beginner Pick", url: "https://mistfallhunterwiki.online/classes/mercenary", position: 4},
          {name: "Blackarrow - B Tier - Best Solo Scout", url: "https://mistfallhunterwiki.online/classes/blackarrow", position: 5},
          {name: "Seer - C Tier - Best Team Support", url: "https://mistfallhunterwiki.online/classes/seer", position: 6}
        ]
      )} />
    </>
  );
}

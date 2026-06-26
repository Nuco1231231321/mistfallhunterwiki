import {ArticleGuideTemplate} from "@/components/templates/ArticleGuideTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getGuidePage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema, howToSchema} from "@/lib/schema";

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
      <JsonLd data={articleSchema(page.seo, page.title, "/beginner-guide", page.heroImage, page.updatedAt, page.updatedAt)} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={howToSchema(
        "How to Start Playing Mistfall Hunter",
        "A step-by-step beginner guide covering class choice, first route, gear risk, and extraction timing.",
        [
          {name: "Choose a forgiving class", text: "Start with Mercenary for safe frontline learning or Blackarrow for ranged scouting. Avoid high-risk classes like Shadowstrix until route basics are understood."},
          {name: "Plan your first route", text: "Enter with one clear objective: learn the route, farm a resource, or test a weapon. Do not mix goals on your first runs."},
          {name: "Use cheap gear", text: "Bring only gear you can afford to lose. Beginner progression comes from repeated safe exits, not one overloaded inventory."},
          {name: "Avoid unnecessary fights", text: "Fight only when it protects your route objective. Extraction value beats highlight plays."},
          {name: "Extract when the route pays off", text: "Leave when your inventory has value, not when the map feels empty. A small successful haul beats a lost large one."}
        ],
        page.heroImage
      )} />
    </>
  );
}

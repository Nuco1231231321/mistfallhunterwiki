import {JsonLd} from "@/components/seo/JsonLd";
import {HomeHubTemplate} from "@/components/templates/HomeHubTemplate";
import {homeHeroImage} from "@/content/hubs/home";
import {getHomePage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema, imageObjectSchema, itemListSchema} from "@/lib/schema";

const page = getHomePage();

export const metadata = buildMetadata(page.seo, homeHeroImage);

export default function HomePage() {
  return (
    <>
      <HomeHubTemplate page={page} heroImage={homeHeroImage} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}])} />
      <JsonLd data={articleSchema(page.seo, page.title, "/", homeHeroImage, page.editorial?.updatedAt, page.editorial?.updatedAt)} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={imageObjectSchema(homeHeroImage)} />
      <JsonLd data={itemListSchema(
        "Mistfall Hunter Wiki Guide Categories",
        "Core guide categories covering classes, builds, weapons, maps, bosses, and resources.",
        page.featuredLinks.map((link, i) => ({
          name: link.label,
          url: `https://mistfallhunterwiki.online${link.href}`,
          position: i + 1
        })),
        homeHeroImage
      )} />
    </>
  );
}

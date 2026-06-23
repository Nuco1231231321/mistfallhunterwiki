import {JsonLd} from "@/components/seo/JsonLd";
import {HomeHubTemplate} from "@/components/templates/HomeHubTemplate";
import {homeHeroImage} from "@/content/hubs/home";
import {getHomePage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema, faqSchema, imageObjectSchema} from "@/lib/schema";

const page = getHomePage();

export const metadata = buildMetadata(page.seo, homeHeroImage);

export default function HomePage() {
  return (
    <>
      <HomeHubTemplate page={page} heroImage={homeHeroImage} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}])} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={imageObjectSchema(homeHeroImage)} />
    </>
  );
}

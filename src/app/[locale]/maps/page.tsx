import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllEntityPages, getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema} from "@/lib/schema";

const page = getCategoryHub("maps");

if (!page) {
  throw new Error("Maps hub content is missing");
}

export const metadata = buildMetadata(page.seo);

export default function MapsPage() {
  const childrenList = getAllEntityPages("map").map((item) => ({
    label: item.name,
    href: `/maps/${item.slug}`,
    description: item.summary
  }));

  return (
    <>
      <CategoryHubTemplate page={page} childrenList={childrenList} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Maps", href: "/maps"}])} />
    </>
  );
}

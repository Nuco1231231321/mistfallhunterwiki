import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllEntityPages, getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema, itemListSchema} from "@/lib/schema";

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
      <JsonLd data={itemListSchema(
        "Mistfall Hunter Maps - Complete Map Guide List",
        "All Mistfall Hunter maps with route planning, extraction points, boss locations, and resource farming zones.",
        childrenList.map((item, i) => ({
          name: item.label,
          url: `https://mistfallhunterwiki.online${item.href}`,
          position: i + 1
        }))
      )} />
    </>
  );
}

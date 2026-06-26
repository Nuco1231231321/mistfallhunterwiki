import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllEntityPages, getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema, itemListSchema} from "@/lib/schema";

const page = getCategoryHub("resources");

if (!page) {
  throw new Error("Resources hub content is missing");
}

export const metadata = buildMetadata(page.seo);

export default function ResourcesPage() {
  const childrenList = getAllEntityPages("resource").map((item) => ({
    label: item.name,
    href: `/resources/${item.slug}`,
    description: item.summary
  }));

  return (
    <>
      <CategoryHubTemplate page={page} childrenList={childrenList} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Resources", href: "/resources"}])} />
      <JsonLd data={itemListSchema(
        "Mistfall Hunter Resources - Complete Resource Guide List",
        "All Mistfall Hunter resources including Gyldenblod, materials, affixes, and gear systems with farming routes and spending priorities.",
        childrenList.map((item, i) => ({
          name: item.label,
          url: `https://mistfallhunterwiki.online${item.href}`,
          position: i + 1
        }))
      )} />
    </>
  );
}

import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllEntityPages, getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema, itemListSchema} from "@/lib/schema";

const page = getCategoryHub("weapons");

if (!page) {
  throw new Error("Weapons hub content is missing");
}

export const metadata = buildMetadata(page.seo);

export default function WeaponsPage() {
  const childrenList = getAllEntityPages("weapon").map((item) => ({
    label: item.name,
    href: `/weapons/${item.slug}`,
    description: item.summary
  }));

  return (
    <>
      <CategoryHubTemplate page={page} childrenList={childrenList} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Weapons", href: "/weapons"}])} />
      <JsonLd data={itemListSchema(
        "Mistfall Hunter Weapons - Complete Weapon Guide List",
        "All weapons in Mistfall Hunter with role fit, recommended classes, combat use cases, and related build links.",
        childrenList.map((item, i) => ({
          name: item.label,
          url: `https://mistfallhunterwiki.online${item.href}`,
          position: i + 1
        }))
      )} />
    </>
  );
}

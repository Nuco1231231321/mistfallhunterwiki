import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllEntityPages, getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema} from "@/lib/schema";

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
    </>
  );
}

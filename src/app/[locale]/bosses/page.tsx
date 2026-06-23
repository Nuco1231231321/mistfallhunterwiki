import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllEntityPages, getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema} from "@/lib/schema";

const page = getCategoryHub("bosses");

if (!page) {
  throw new Error("Bosses hub content is missing");
}

export const metadata = buildMetadata(page.seo);

export default function BossesPage() {
  const childrenList = getAllEntityPages("boss").map((item) => ({
    label: item.name,
    href: `/bosses/${item.slug}`,
    description: item.summary
  }));

  return (
    <>
      <CategoryHubTemplate page={page} childrenList={childrenList} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Bosses", href: "/bosses"}])} />
    </>
  );
}

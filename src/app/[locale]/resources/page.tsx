import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllEntityPages, getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema} from "@/lib/schema";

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
    </>
  );
}

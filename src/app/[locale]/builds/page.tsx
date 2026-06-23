import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllBuildPages, getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema} from "@/lib/schema";

const page = getCategoryHub("builds");

if (!page) {
  throw new Error("Builds hub content is missing");
}

export const metadata = buildMetadata(page.seo);

export default function BuildsPage() {
  const builds = getAllBuildPages();
  const childrenList = builds.map((item) => ({
    label: item.title,
    href: `/builds/${item.slug}`,
    description: item.summary
  }));

  return (
    <>
      <CategoryHubTemplate page={page} childrenList={childrenList} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Builds", href: "/builds"}])} />
    </>
  );
}

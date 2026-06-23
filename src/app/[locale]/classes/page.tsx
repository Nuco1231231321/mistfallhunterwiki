import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllClassPages, getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema} from "@/lib/schema";

const page = getCategoryHub("classes");

if (!page) {
  throw new Error("Classes hub content is missing");
}

export const metadata = buildMetadata(page.seo);

export default function ClassesPage() {
  const childrenList = getAllClassPages().map((item) => ({
    label: item.name,
    href: `/classes/${item.slug}`,
    description: item.summary
  }));

  return (
    <>
      <CategoryHubTemplate page={page} childrenList={childrenList} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Classes", href: "/classes"}])} />
    </>
  );
}

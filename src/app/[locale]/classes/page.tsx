import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllClassPages, getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema, itemListSchema} from "@/lib/schema";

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
      <JsonLd data={itemListSchema(
        "Mistfall Hunter Classes - Complete Class List",
        "All playable classes in Mistfall Hunter compared by role, difficulty, solo value, team value, and recommended weapons.",
        getAllClassPages().map((item, i) => ({
          name: `${item.name} - ${item.role}`,
          url: `https://mistfallhunterwiki.online/classes/${item.slug}`,
          position: i + 1
        }))
      )} />
    </>
  );
}

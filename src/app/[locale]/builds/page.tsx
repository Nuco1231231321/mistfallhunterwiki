import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllBuildPages, getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema, itemListSchema} from "@/lib/schema";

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
      <JsonLd data={itemListSchema(
        "Mistfall Hunter Builds - Best Build Collection",
        "Curated Mistfall Hunter builds for beginner, solo, PvP, PvE, and team play with loadout tables, rotation guides, and affix priorities.",
        builds.map((item, i) => ({
          name: item.title,
          url: `https://mistfallhunterwiki.online/builds/${item.slug}`,
          position: i + 1
        }))
      )} />
    </>
  );
}

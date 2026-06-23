import {CategoryHubTemplate} from "@/components/templates/CategoryHubTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getCategoryHub} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {breadcrumbSchema} from "@/lib/schema";

const page = getCategoryHub("news");

if (!page) {
  throw new Error("News hub content is missing");
}

export const metadata = buildMetadata(page.seo);

export default function NewsPage() {
  return (
    <>
      <CategoryHubTemplate page={page} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "News", href: "/news"}])} />
    </>
  );
}

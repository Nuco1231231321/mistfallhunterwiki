import {notFound} from "next/navigation";
import {ClassDetailTemplate} from "@/components/templates/ClassDetailTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllEntityPages, getEntityPage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema, imageObjectSchema} from "@/lib/schema";

type Props = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return getAllEntityPages("map").map((page) => ({slug: page.slug}));
}

export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const page = getEntityPage("map", slug);
  return page ? buildMetadata(page.seo, page.image) : {};
}

export default async function MapPage({params}: Props) {
  const {slug} = await params;
  const page = getEntityPage("map", slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <ClassDetailTemplate page={page} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Maps", href: "/maps"}, {labelKey: page.name, href: `/maps/${page.slug}`}])} />
      <JsonLd data={articleSchema(page.seo, `Mistfall Hunter ${page.name} Map Guide`, `/maps/${page.slug}`, page.image, page.updatedAt, page.updatedAt)} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={imageObjectSchema(page.image)} />
    </>
  );
}

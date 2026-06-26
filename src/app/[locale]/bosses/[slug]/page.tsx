import {notFound} from "next/navigation";
import {ClassDetailTemplate} from "@/components/templates/ClassDetailTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllEntityPages, getEntityPage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema, imageObjectSchema} from "@/lib/schema";

type Props = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return getAllEntityPages("boss").map((page) => ({slug: page.slug}));
}

export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const page = getEntityPage("boss", slug);
  return page ? buildMetadata(page.seo, page.image) : {};
}

export default async function BossPage({params}: Props) {
  const {slug} = await params;
  const page = getEntityPage("boss", slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <ClassDetailTemplate page={page} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Bosses", href: "/bosses"}, {labelKey: page.name, href: `/bosses/${page.slug}`}])} />
      <JsonLd data={articleSchema(page.seo, `Mistfall Hunter ${page.name} Boss Guide`, `/bosses/${page.slug}`, page.image, page.updatedAt, page.updatedAt)} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={imageObjectSchema(page.image)} />
    </>
  );
}

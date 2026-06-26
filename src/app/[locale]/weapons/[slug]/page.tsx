import {notFound} from "next/navigation";
import {ClassDetailTemplate} from "@/components/templates/ClassDetailTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllEntityPages, getEntityPage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema, imageObjectSchema} from "@/lib/schema";

type Props = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return getAllEntityPages("weapon").map((page) => ({slug: page.slug}));
}

export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const page = getEntityPage("weapon", slug);
  return page ? buildMetadata(page.seo, page.image) : {};
}

export default async function WeaponPage({params}: Props) {
  const {slug} = await params;
  const page = getEntityPage("weapon", slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <ClassDetailTemplate page={page} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Weapons", href: "/weapons"}, {labelKey: page.name, href: `/weapons/${page.slug}`}])} />
      <JsonLd data={articleSchema(page.seo, `Mistfall Hunter ${page.name} Guide`, `/weapons/${page.slug}`, page.image, page.updatedAt, page.updatedAt)} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={imageObjectSchema(page.image)} />
    </>
  );
}

import {notFound} from "next/navigation";
import {ClassDetailTemplate} from "@/components/templates/ClassDetailTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllClassPages, getClassPage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema, imageObjectSchema} from "@/lib/schema";

type Props = {
  params: Promise<{slug: string}>;
};

export function generateStaticParams() {
  return getAllClassPages().map((page) => ({slug: page.slug}));
}

export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const page = getClassPage(slug);

  if (!page) {
    return {};
  }

  return buildMetadata(page.seo, page.image);
}

export default async function ClassDetailPage({params}: Props) {
  const {slug} = await params;
  const page = getClassPage(slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <ClassDetailTemplate page={page} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Classes", href: "/classes"}, {labelKey: page.name, href: `/classes/${page.slug}`}])} />
      <JsonLd data={articleSchema(page.seo, `Mistfall Hunter ${page.name} Guide`, `/classes/${page.slug}`, page.image, page.updatedAt, page.updatedAt)} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={imageObjectSchema(page.image)} />
    </>
  );
}

import {notFound} from "next/navigation";
import {BuildDetailTemplate} from "@/components/templates/BuildDetailTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getAllBuildPages, getBuildPage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema} from "@/lib/schema";

type Props = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return getAllBuildPages().map((page) => ({slug: page.slug}));
}

export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const page = getBuildPage(slug);
  return page ? buildMetadata(page.seo) : {};
}

export default async function BuildPage({params}: Props) {
  const {slug} = await params;
  const page = getBuildPage(slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <BuildDetailTemplate page={page} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "Builds", href: "/builds"}, {labelKey: page.title, href: `/builds/${page.slug}`}])} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={articleSchema(page.seo, page.title, `/builds/${page.slug}`)} />
    </>
  );
}

import {notFound} from "next/navigation";
import {ArticleGuideTemplate} from "@/components/templates/ArticleGuideTemplate";
import {JsonLd} from "@/components/seo/JsonLd";
import {getGuidePage} from "@/lib/content";
import {buildMetadata} from "@/lib/seo";
import {articleSchema, breadcrumbSchema, faqSchema} from "@/lib/schema";

type Props = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return [{slug: "launch-tracking"}, {slug: "patch-notes"}, {slug: "tracing-the-trail"}, {slug: "the-way-out"}, {slug: "digging-deeper"}];
}

export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const page = getGuidePage(slug);
  return page ? buildMetadata(page.seo, page.heroImage) : {};
}

export default async function NewsDetailPage({params}: Props) {
  const {slug} = await params;
  const page = getGuidePage(slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <ArticleGuideTemplate page={page} />
      <JsonLd data={breadcrumbSchema([{labelKey: "Home", href: "/"}, {labelKey: "News", href: "/news"}, {labelKey: page.title, href: `/news/${slug}`}])} />
      <JsonLd data={faqSchema(page.faqs)} />
      <JsonLd data={articleSchema(page.seo, page.title, `/news/${slug}`, page.heroImage)} />
    </>
  );
}

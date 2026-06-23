import type {GuidePage} from "@/lib/types";
import {Badge} from "@/components/ui/Badge";
import {Card} from "@/components/ui/Card";
import {HeroBackdrop} from "@/components/ui/MediaFrame";
import {
  ChecklistBlocks,
  EditorialLine,
  FaqBlock,
  ImageSlotBlocks,
  IntentLinkPanel,
  MistakesBlock,
  QuickAnswer,
  RankingStoryBlocks,
  SectionBlocks,
  SourceNote,
  TableBlocks,
  slugify
} from "@/components/templates/ContentBlocks";

type ArticleGuideTemplateProps = {
  page: GuidePage;
};

export function ArticleGuideTemplate({page}: ArticleGuideTemplateProps) {
  const isRankingArticle = page.layout === "ranking-article";

  return (
    <>
      <section className="bg-ink-black text-pure-white">
        <div className={`relative isolate overflow-hidden ${isRankingArticle ? "min-h-[360px] md:min-h-[460px]" : "min-h-[430px] md:min-h-[560px]"}`}>
          <HeroBackdrop image={page.heroImage} priority />
          <div className={`site-shell flex items-end py-10 md:py-14 ${isRankingArticle ? "min-h-[360px] md:min-h-[460px]" : "min-h-[430px] md:min-h-[560px]"}`}>
            <div className="max-w-3xl">
              <Badge tone="green">{isRankingArticle ? "Tier List" : "Guide"}</Badge>
              <h1 className={`mt-5 font-black leading-[1.02] ${isRankingArticle ? "text-[34px] md:text-[54px]" : "text-[40px] md:text-[64px]"}`}>{page.title}</h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-pure-white/86 md:text-lg">{page.summary}</p>
              <EditorialLine
                updatedAt={page.updatedAt}
                editorialOwner={page.editorialOwner}
                wordTarget={page.wordTarget}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="site-shell grid gap-6 py-10 lg:grid-cols-[1fr_300px]">
        <article className="grid gap-5">
          <IntentLinkPanel links={page.intentLinks} />
          <QuickAnswer>{page.quickAnswer ?? page.firstScreenAnswer}</QuickAnswer>
          <TableBlocks tables={page.tables} />
          <RankingStoryBlocks groups={page.rankingGroups} />
          <ChecklistBlocks checklists={page.checklists} />
          <SectionBlocks sections={page.sections} />
          <MistakesBlock items={page.commonMistakes} />
          <ImageSlotBlocks slots={page.imageSlots} />
          <FaqBlock faqs={page.faqs} />
          <SourceNote>{page.sourceNote}</SourceNote>
        </article>
        <aside className="grid content-start gap-3">
          <h2 className="text-xl font-bold">Table of Contents</h2>
          {page.tables?.map((table) => (
            <a
              key={table.title}
              href={`#${slugify(table.title)}`}
              className="block border border-ash-gray p-3 text-sm font-semibold hover:border-xbox-green"
            >
              {table.title}
            </a>
          ))}
          {page.rankingGroups?.map((group) => (
            <a
              key={group.title}
              href={`#${slugify(group.title)}`}
              className="block border border-ash-gray p-3 text-sm font-semibold hover:border-xbox-green"
            >
              {group.title}
            </a>
          ))}
          {page.checklists?.map((checklist) => (
            <a
              key={checklist.title}
              href={`#${slugify(checklist.title)}`}
              className="block border border-ash-gray p-3 text-sm font-semibold hover:border-xbox-green"
            >
              {checklist.title}
            </a>
          ))}
          {page.sections.map((section) => (
            <a
              key={section.heading}
              href={`#${slugify(section.heading)}`}
              className="block border border-ash-gray p-3 text-sm font-semibold hover:border-xbox-green"
            >
              {section.heading}
            </a>
          ))}
          <h2 className="mt-4 text-xl font-bold">Related Guides</h2>
          {page.relatedLinks.map((link) => (
            <Card key={link.href} href={link.href} title={link.label} description={link.description} />
          ))}
        </aside>
      </section>
    </>
  );
}

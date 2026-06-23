import {useTranslations} from "next-intl";
import type {BuildPage} from "@/lib/types";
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
  SectionBlocks,
  SourceNote,
  TableBlocks
} from "@/components/templates/ContentBlocks";

type BuildDetailTemplateProps = {
  page: BuildPage;
};

export function BuildDetailTemplate({page}: BuildDetailTemplateProps) {
  const t = useTranslations("ui");

  return (
    <>
      <section className="bg-ink-black text-pure-white">
        <div className="relative isolate min-h-[470px] overflow-hidden md:min-h-[620px]">
          <HeroBackdrop image={page.imageSlots?.[0]?.image} priority />
          <div className="site-shell flex min-h-[470px] items-end py-10 md:min-h-[620px] md:py-14">
            <div className="max-w-3xl">
              <Badge tone="green">{page.roleType}</Badge>
              <h1 className="mt-5 text-[40px] font-black leading-[1.02] md:text-[64px]">{page.title}</h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-pure-white/86 md:text-lg">{page.summary}</p>
              <EditorialLine
                updatedAt={page.updatedAt}
                editorialOwner={page.editorialOwner}
                wordTarget={page.wordTarget}
              />
              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Metric label={t("difficulty")} value={page.difficulty} />
                <Metric label={t("patchVersion")} value={page.patchVersion} />
                <Metric label="Updated" value={page.updatedAt} />
                <Metric label="Class" value={page.classSlug} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-shell grid gap-5 py-10 lg:grid-cols-[1fr_320px]">
        <div className="grid gap-5">
          <IntentLinkPanel links={page.intentLinks} />
          <QuickAnswer>{page.quickAnswer ?? page.coreLoop}</QuickAnswer>
          <TableBlocks tables={page.tables} />
          <ChecklistBlocks checklists={page.checklists} />
          <SectionBlocks
            sections={[
              {heading: t("coreLoop"), body: page.coreLoop},
              ...(page.earlyGame ? [{heading: "Early Game Plan", body: page.earlyGame}] : []),
              ...(page.midGame ? [{heading: "Mid Game Plan", body: page.midGame}] : []),
              ...(page.lateGame ? [{heading: "Late Game Plan", body: page.lateGame}] : [])
            ]}
          />
          <Priority title="Skill Priority" items={page.skillPriority} />
          <Priority title="Attribute Priority" items={page.attributePriority} />
          <Priority title="Weapon Priority" items={page.weaponPriority} />
          <Priority title="Gear Priority" items={page.gearPriority} />
          <Priority title="Affix Priority" items={page.affixPriority} />
          <Priority title={t("rotation")} items={page.rotation} ordered />
          <Priority title={t("strengths")} items={page.strengths} />
          <Priority title={t("weaknesses")} items={page.weaknesses} />
          <Priority title="Counterplay" items={page.counterplay} />
          <Priority title={t("alternatives")} items={page.alternatives} />
          <Priority title="Matchup Tips" items={page.matchupTips ?? []} />
          <Priority title="Resource Needs" items={page.resourceNeeds ?? []} />
          <MistakesBlock items={page.commonMistakes} />
          <ImageSlotBlocks slots={page.imageSlots} />
          <SourceNote>{page.sourceNote}</SourceNote>
        </div>
        <aside className="grid content-start gap-3">
          <h2 className="text-xl font-bold">{t("relatedGuides")}</h2>
          {page.relatedLinks.map((link) => (
            <Card key={link.href} href={link.href} title={link.label} description={link.description} />
          ))}
        </aside>
      </section>
      <section className="site-shell py-4">
        <FaqBlock faqs={page.faqs} />
      </section>
    </>
  );
}

function Metric({label, value}: {label: string; value: string}) {
  return (
    <div className="border border-pure-white/20 bg-ink-black/64 p-4 backdrop-blur">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-pure-white/70">{label}</p>
      <p className="mt-2 font-black capitalize text-pure-white">{value}</p>
    </div>
  );
}

function Priority({title, items, ordered = false}: {title: string; items: string[]; ordered?: boolean}) {
  const List = ordered ? "ol" : "ul";

  return (
    <section className="border border-ash-gray p-5">
      <h2 className="text-xl font-bold">{title}</h2>
      <List className="mt-4 grid gap-2">
        {items.map((item, index) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-graphite">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-xbox-green text-xs font-bold text-pure-white">
              {ordered ? index + 1 : ""}
            </span>
            {item}
          </li>
        ))}
      </List>
    </section>
  );
}

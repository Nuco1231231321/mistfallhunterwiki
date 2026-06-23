import {useTranslations} from "next-intl";
import type {EntityPage} from "@/lib/types";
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

type ClassDetailTemplateProps = {
  page: EntityPage;
};

export function ClassDetailTemplate({page}: ClassDetailTemplateProps) {
  const t = useTranslations("ui");

  return (
    <>
      <section className="bg-ink-black text-pure-white">
        <div className="relative isolate min-h-[470px] overflow-hidden md:min-h-[620px]">
          <HeroBackdrop image={page.image} priority />
          <div className="site-shell flex min-h-[470px] items-end py-10 md:min-h-[620px] md:py-14">
            <div className="max-w-3xl">
              <Badge>{page.type}</Badge>
              <h1 className="mt-5 text-[40px] font-black leading-[1.02] md:text-[64px]">
                Mistfall Hunter {page.name} Guide
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-pure-white/86 md:text-lg">{page.summary}</p>
              <EditorialLine
                updatedAt={page.updatedAt}
                editorialOwner={page.editorialOwner}
                wordTarget={page.wordTarget}
              />
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="border border-pure-white/20 bg-ink-black/64 p-4 backdrop-blur">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-pure-white/70">{t("role")}</p>
                  <p className="mt-2 font-black">{page.role}</p>
                </div>
                <div className="border border-pure-white/20 bg-ink-black/64 p-4 backdrop-blur">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-pure-white/70">{t("difficulty")}</p>
                  <p className="mt-2 font-black">{page.difficulty}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-shell grid gap-5 py-10 lg:grid-cols-[1fr_320px]">
        <div className="grid gap-5">
          <h2 className="sr-only">{t("quickVerdict")}</h2>
          <IntentLinkPanel links={page.intentLinks} />
          <QuickAnswer>{page.quickAnswer ?? page.summary}</QuickAnswer>
          <TableBlocks tables={page.tables} />
          <ChecklistBlocks checklists={page.checklists} />
          <SectionBlocks
            sections={[
              ...(page.playstyle ? [{heading: "Playstyle", body: page.playstyle}] : []),
              ...(page.soloValue ? [{heading: "Solo Value", body: page.soloValue}] : []),
              ...(page.teamValue ? [{heading: "Team Value", body: page.teamValue}] : []),
              ...(page.combatRole ? [{heading: "Combat Role", body: page.combatRole}] : []),
              ...(page.routePlan ? [{heading: "Route Plan", body: page.routePlan}] : []),
              ...(page.rewardNotes ? [{heading: "Rewards and Uses", body: page.rewardNotes}] : []),
              ...(page.sections ?? [])
            ]}
          />
          <InfoList title={t("recommendedWeapons")} items={page.recommendedWeapons ?? []} />
          <InfoList title={t("recommendedBuilds")} items={page.recommendedBuilds ?? []} />
          <InfoList title={t("strengths")} items={page.strengths} />
          <InfoList title={t("weaknesses")} items={page.weaknesses} />
          <InfoList title={t("bestScenarios")} items={page.bestScenarios ?? []} />
          <InfoList title="Best Use Cases" items={page.bestUseCases ?? []} />
          <InfoList title="Avoid When" items={page.avoidWhen ?? []} />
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
        <h2 className="sr-only">{t("faq")}</h2>
        <FaqBlock faqs={page.faqs} />
      </section>
    </>
  );
}

function InfoList({title, items}: {title: string; items: string[]}) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="border border-ash-gray p-5">
      <h2 className="text-xl font-bold">{title}</h2>
      <ul className="mt-4 grid gap-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-6 text-graphite">
            <span className="mt-2 h-2 w-2 shrink-0 bg-xbox-green" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

import {useTranslations} from "next-intl";
import type {HubPage, ImageAsset} from "@/lib/types";
import {Badge} from "@/components/ui/Badge";
import {ButtonLink} from "@/components/ui/ButtonLink";
import {Card} from "@/components/ui/Card";
import {HeroBackdrop} from "@/components/ui/MediaFrame";
import {
  ChecklistBlocks,
  EditorialLine,
  FaqBlock,
  ImageSlotBlocks,
  IntentLinkPanel,
  QuickAnswer,
  SectionBlocks,
  SourceNote,
  TableBlocks
} from "@/components/templates/ContentBlocks";

type HomeHubTemplateProps = {
  page: HubPage;
  heroImage?: ImageAsset;
};

export function HomeHubTemplate({page, heroImage}: HomeHubTemplateProps) {
  const t = useTranslations("ui");

  return (
    <>
      <section className="bg-ink-black text-pure-white">
        <div className="relative isolate min-h-[calc(100svh-112px)] overflow-hidden md:min-h-[680px]">
          <HeroBackdrop image={heroImage} priority />
          <div className="site-shell flex min-h-[calc(100svh-112px)] items-end py-8 md:min-h-[680px] md:py-14">
            <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,0.95fr)_420px] lg:items-end">
              <div className="max-w-3xl">
                <Badge>Mistfall Hunter</Badge>
                <h1 className="mt-5 text-[42px] font-black leading-[0.98] tracking-normal md:text-[64px] lg:text-[76px]">
                  {page.title}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-pure-white/90 md:text-lg">
                  {page.intro}
                </p>
                <EditorialLine
                  updatedAt={page.editorial?.updatedAt}
                  editorialOwner={page.editorial?.editorialOwner}
                  wordTarget={page.editorial?.wordTarget}
                />
                <div className="mt-7 flex flex-wrap gap-3">
                  <ButtonLink href="/beginner-guide">Start Here</ButtonLink>
                  <ButtonLink href="/classes/tier-list" variant="ghost">
                    Tier List
                  </ButtonLink>
                </div>
              </div>
              <aside className="border border-pure-white/20 bg-ink-black/72 p-5 backdrop-blur">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-volt-lime">
                  Start route
                </p>
                <div className="mt-4 grid gap-3">
                  {page.featuredLinks.slice(0, 4).map((link) => (
                    <ButtonLink key={link.href} href={link.href} variant="dark">
                      {link.label}
                    </ButtonLink>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="site-shell py-10 md:py-14">
        <div className="mb-8">
          <IntentLinkPanel links={page.editorial?.intentLinks} />
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-xbox-green">
              {t("quickLinks")}
            </p>
            <h2 className="mt-2 text-3xl font-black md:text-4xl">Choose your next decision</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-graphite">
            Every entry is a route into the wiki: class choice, build planning, map risk, boss prep, or farming value.
          </p>
        </div>
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {page.featuredLinks.map((link) => (
            <Card
              key={link.href}
              href={link.href}
              title={link.label}
              description={link.description}
              image={link.image}
            />
          ))}
        </div>
      </section>

      <section className="site-shell grid gap-5 py-10">
        <QuickAnswer>{page.editorial?.quickAnswer}</QuickAnswer>
        <TableBlocks tables={page.editorial?.tables} />
        <ChecklistBlocks checklists={page.editorial?.checklists} />
        <SectionBlocks sections={page.sections} />
        <ImageSlotBlocks slots={page.editorial?.imageSlots} />
        <SourceNote>{page.editorial?.sourceNote}</SourceNote>
      </section>

      <section className="site-shell py-10 md:py-14">
        <div className="grid gap-6 border-y border-black/10 py-8 lg:grid-cols-[320px_1fr] lg:items-start">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-xbox-green">
              {t("popularTopics")}
            </p>
            <h2 className="mt-2 text-3xl font-black md:text-4xl">Guide routes</h2>
            <p className="mt-4 text-sm leading-6 text-graphite">
              Use these routes when you know the problem you are trying to solve. Each route points to a small cluster instead of forcing one long homepage.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {page.groups.map((group) => (
              <article key={group.title} className="field-panel p-5">
                <Badge tone="green">{group.title}</Badge>
                <p className="mt-4 min-h-16 text-sm leading-6 text-graphite">{group.description}</p>
                <ul className="mt-4 divide-y divide-black/10 border-y border-black/10">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="flex min-h-12 items-center justify-between gap-3 py-3 text-sm font-black uppercase tracking-[0.1em] text-ink-black hover:text-xbox-green"
                      >
                        <span>{link.label}</span>
                        <span aria-hidden="true">&gt;</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {page.faqs?.length ? (
        <section className="site-shell py-10">
          <h2 className="sr-only">{t("faq")}</h2>
          <FaqBlock faqs={page.faqs} />
        </section>
      ) : null}
    </>
  );
}

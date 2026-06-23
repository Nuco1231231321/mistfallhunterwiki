import type {HubPage, LinkRecord} from "@/lib/types";
import {Badge} from "@/components/ui/Badge";
import {HeroBackdrop, MediaFrame} from "@/components/ui/MediaFrame";
import {ResponsiveTable} from "@/components/ui/ResponsiveTable";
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
import {Link} from "@/i18n/navigation";

type CategoryHubTemplateProps = {
  page: HubPage;
  childrenList?: LinkRecord[];
};

export function CategoryHubTemplate({page, childrenList = page.featuredLinks}: CategoryHubTemplateProps) {
  const heroImage = page.featuredLinks.find((link) => link.image)?.image ?? page.editorial?.imageSlots?.[0]?.image;

  return (
    <>
      <section className="bg-ink-black text-pure-white">
        <div className="relative isolate min-h-[430px] overflow-hidden md:min-h-[560px]">
          <HeroBackdrop image={heroImage} priority />
          <div className="site-shell flex min-h-[430px] items-end py-10 md:min-h-[560px] md:py-14">
            <div className="max-w-3xl">
              <Badge tone="green">Guide Hub</Badge>
              <h1 className="mt-5 text-[40px] font-black leading-[1.02] md:text-[64px]">{page.title}</h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-pure-white/86 md:text-lg">{page.intro}</p>
              <EditorialLine
                updatedAt={page.editorial?.updatedAt}
                editorialOwner={page.editorial?.editorialOwner}
                wordTarget={page.editorial?.wordTarget}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="site-shell grid gap-6 py-10 md:grid-cols-[minmax(0,1fr)_300px] md:py-14">
        <article className="grid gap-5">
          <IntentLinkPanel links={page.editorial?.intentLinks} />
          <QuickAnswer>{page.editorial?.quickAnswer}</QuickAnswer>
          <TableBlocks tables={page.editorial?.tables} />
          <ChecklistBlocks checklists={page.editorial?.checklists} />
          <SectionBlocks sections={page.sections} />
          <MistakesBlock items={page.editorial?.commonMistakes} />
          <ImageSlotBlocks slots={page.editorial?.imageSlots} />
        </article>
        <aside className="hidden content-start border-l border-black/10 pl-5 md:grid">
          <p className="text-[11px] font-black uppercase tracking-[0.14em] text-xbox-green">
            In this guide
          </p>
          <nav className="mt-4 grid gap-2" aria-label={`${page.title} sections`}>
            {page.editorial?.tables?.map((table) => (
              <a key={table.title} href={`#${slugifyLocal(table.title)}`} className="border-b border-black/10 py-2 text-sm font-bold hover:text-xbox-green">
                {table.title}
              </a>
            ))}
            {page.sections?.map((section) => (
              <a key={section.heading} href={`#${slugifyLocal(section.heading)}`} className="border-b border-black/10 py-2 text-sm font-bold hover:text-xbox-green">
                {section.heading}
              </a>
            ))}
          </nav>
        </aside>
      </section>

      <section className="site-shell py-4 md:py-8">
        <div className="border-y border-black/10 py-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-xbox-green">
              Open a focused page
            </p>
            <h2 className="mt-2 text-3xl font-black">Recommended next reads</h2>
            <p className="mt-3 text-sm leading-6 text-graphite">
              Pick one detailed page after you have the overview. These entries are the main routes into the wiki, not a second index.
            </p>
          </div>
          <div className="mt-7 grid gap-4">
            {page.featuredLinks.map((link) => (
              <FeaturedGuideRow key={link.href} link={link} />
            ))}
          </div>
        </div>
      </section>

      {childrenList.length > page.featuredLinks.length ? (
        <section className="site-shell py-4">
          <ResponsiveTable
            items={childrenList}
            cardTitle={(item) => item.label}
            columns={[
              {key: "name", header: "Name", render: (item) => item.label},
              {key: "summary", header: "What You Will Find", render: (item) => item.description ?? "A focused Mistfall Hunter guide with related class, build, map, boss, or resource links."}
            ]}
          />
        </section>
      ) : null}

      {page.groups.length ? (
        <section className="site-shell py-10 md:py-14">
          <div className="grid gap-5 md:grid-cols-2">
            {page.groups.map((group) => (
              <article key={group.title} className="field-panel p-5">
                <Badge tone="green">{group.title}</Badge>
                <p className="mt-4 text-sm leading-6 text-graphite">{group.description}</p>
                <div className="mt-5 grid gap-2">
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex min-h-12 items-center justify-between border-y border-black/10 px-1 py-3 text-sm font-black hover:text-xbox-green"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true">&gt;</span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="site-shell grid gap-5 py-10">
        <FaqBlock faqs={page.faqs} />
        <SourceNote>{page.editorial?.sourceNote}</SourceNote>
      </section>
    </>
  );
}

function FeaturedGuideRow({link}: {link: LinkRecord}) {
  return (
    <Link
      href={link.href}
      className="group grid overflow-hidden border border-black/10 bg-pure-white shadow-[0_18px_40px_rgba(0,0,0,0.05)] transition-colors hover:border-xbox-green md:grid-cols-[280px_1fr]"
    >
      <div className="bg-ink-black">
        <MediaFrame image={link.image} variant="card" showCaption={false} />
      </div>
      <div className="flex min-h-40 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.14em] text-xbox-green">
            Guide
          </p>
          <h3 className="mt-2 text-2xl font-black leading-tight group-hover:text-xbox-green">
            {link.label}
          </h3>
          {link.description ? (
            <p className="mt-3 max-w-2xl text-sm leading-6 text-graphite">{link.description}</p>
          ) : null}
        </div>
        <p className="mt-5 text-[12px] font-black uppercase tracking-[0.12em] text-ink-black group-hover:text-xbox-green">
          Read guide &gt;
        </p>
      </div>
    </Link>
  );
}

function slugifyLocal(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

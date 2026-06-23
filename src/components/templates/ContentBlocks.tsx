import type {
  Checklist,
  ContentTable,
  FaqItem,
  ImageSlot,
  IntentLink,
  PageSection,
  RankingGroup
} from "@/lib/types";
import {Link} from "@/i18n/navigation";
import {MediaFrame} from "@/components/ui/MediaFrame";
import {ResponsiveTable} from "@/components/ui/ResponsiveTable";

export function EditorialLine({
  updatedAt,
  editorialOwner,
  wordTarget
}: {
  updatedAt?: string;
  editorialOwner?: string;
  wordTarget?: string;
}) {
  if (!updatedAt && !editorialOwner && !wordTarget) {
    return null;
  }

  return (
    <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-black uppercase tracking-[0.14em] text-current opacity-75">
      {updatedAt ? <span className="border border-current/25 px-2 py-1">Updated {updatedAt}</span> : null}
      {editorialOwner ? <span className="border border-current/25 px-2 py-1">Editorial: {editorialOwner}</span> : null}
      {wordTarget ? <span className="border border-current/25 px-2 py-1">{wordTarget}</span> : null}
    </div>
  );
}

export function QuickAnswer({children}: {children?: string}) {
  if (!children) {
    return null;
  }

  return (
    <article className="tactical-rule field-panel p-5 pl-7">
      <h2 className="text-xl font-black">Quick Answer</h2>
      <p className="mt-3 text-sm leading-6 text-graphite md:text-base md:leading-7">{children}</p>
    </article>
  );
}

export function IntentLinkPanel({links}: {links?: IntentLink[]}) {
  if (!links?.length) {
    return null;
  }

  return (
    <section className="field-panel p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.14em] text-xbox-green">
            Find what you need
          </p>
          <h2 className="mt-2 text-2xl font-black">Pick the question you came with</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-graphite">
          SERP research shows players usually want a direct answer first: class choice, build choice, extraction rules, affixes, combat, or farming.
        </p>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {links.map((link) => (
          <Link
            key={`${link.href}-${link.label}`}
            href={link.href}
            className="group border border-black/10 bg-bone p-4 transition-colors hover:border-xbox-green hover:bg-mist-green/45"
          >
            {link.intent ? (
              <p className="text-[10px] font-black uppercase tracking-[0.14em] text-xbox-green">
                {link.intent}
              </p>
            ) : null}
            <h3 className="mt-2 text-lg font-black text-ink-black">{link.label}</h3>
            <p className="mt-2 text-sm leading-6 text-graphite">{link.description}</p>
            <p className="mt-3 text-[12px] font-black uppercase tracking-[0.12em] text-ink-black group-hover:text-xbox-green">
              Open section &gt;
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SectionBlocks({sections}: {sections?: PageSection[]}) {
  if (!sections?.length) {
    return null;
  }

  return (
    <>
      {sections.map((section) => (
        <section key={section.heading} id={slugify(section.heading)} className="field-panel p-5">
          <h2 className="text-2xl font-black">{section.heading}</h2>
          <p className="mt-3 text-sm leading-6 text-graphite">{section.body}</p>
          {section.bullets?.length ? (
            <ul className="mt-4 grid gap-2">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2 text-sm leading-6 text-graphite">
                  <span className="mt-2 h-2 w-2 shrink-0 bg-xbox-green" aria-hidden="true" />
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </>
  );
}

export function TableBlocks({tables}: {tables?: ContentTable[]}) {
  if (!tables?.length) {
    return null;
  }

  return (
    <>
      {tables.map((table) => {
        type TableRow = {id: string; row: string[]};
        const items: TableRow[] = table.rows.map((row, index) => ({
          id: `${table.title}-${index}`,
          row
        }));
        const columns = table.columns.map((column, index) => ({
          key: column,
          header: column,
          render: (item: TableRow) => item.row[index] ?? ""
        }));

        return (
          <section key={table.title} id={slugify(table.title)} className="field-panel p-5">
            <h2 className="text-2xl font-black">{table.title}</h2>
            {table.description ? (
              <p className="mt-3 text-sm leading-6 text-graphite">{table.description}</p>
            ) : null}
            <div className="mt-5">
              <ResponsiveTable
                items={items}
                cardTitle={(item) => item.row[0] ?? item.id}
                columns={columns}
              />
            </div>
          </section>
        );
      })}
    </>
  );
}

export function ChecklistBlocks({checklists}: {checklists?: Checklist[]}) {
  if (!checklists?.length) {
    return null;
  }

  return (
    <>
      {checklists.map((checklist) => (
        <section key={checklist.title} id={slugify(checklist.title)} className="field-panel p-5">
          <h2 className="text-2xl font-black">{checklist.title}</h2>
          <ul className="mt-4 grid gap-2">
            {checklist.items.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-graphite">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-xbox-green text-xs font-black text-pure-white">
                  OK
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

export function MistakesBlock({items}: {items?: string[]}) {
  if (!items?.length) {
    return null;
  }

  return (
    <section className="field-panel p-5">
      <h2 className="text-2xl font-black">Common Mistakes</h2>
      <ul className="mt-4 grid gap-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-6 text-graphite">
            <span className="mt-2 h-2 w-2 shrink-0 bg-caution-yellow" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ImageSlotBlocks({slots}: {slots?: ImageSlot[]}) {
  if (!slots?.length) {
    return null;
  }

  return (
    <section className="grid gap-4 md:grid-cols-2">
      {slots.map((slot) => (
        <article key={slot.title} className="field-panel overflow-hidden">
          <MediaFrame image={slot.image} />
          <div className="p-4">
            <h2 className="text-xl font-black">{slot.title}</h2>
            <p className="mt-2 text-sm leading-6 text-graphite">{slot.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

export function RankingStoryBlocks({groups}: {groups?: RankingGroup[]}) {
  if (!groups?.length) {
    return null;
  }

  return (
    <section id="ranking-breakdown" className="grid gap-5">
      {groups.map((group) => (
        <article key={group.tier} id={slugify(group.title)} className="field-panel overflow-hidden">
          <header className="border-b border-black/10 bg-ink-black p-5 text-pure-white">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[12px] font-black uppercase tracking-[0.18em] text-volt-lime">
                  {group.tier}
                </p>
                <h2 className="mt-2 text-3xl font-black">{group.title}</h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-pure-white/78">{group.summary}</p>
            </div>
          </header>
          <div className="grid gap-0">
            {group.entries.map((entry) => (
              <section key={entry.name} id={slugify(entry.name)} className="grid border-b border-black/10 last:border-b-0 lg:grid-cols-[minmax(280px,42%)_1fr]">
                <Link href={entry.href} className="group block bg-ink-black">
                  <MediaFrame image={entry.image} variant="card" showCaption={false} />
                </Link>
                <div className="p-5 md:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={entry.href} className="text-2xl font-black hover:text-xbox-green">
                      {entry.name}
                    </Link>
                    <span className="bg-caution-yellow px-2 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-ink-black">
                      {group.tier}
                    </span>
                  </div>
                  <p className="mt-3 border-l-4 border-xbox-green pl-4 text-sm font-bold leading-6 text-ink-black">
                    {entry.verdict}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-graphite">{entry.body}</p>
                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    {entry.strengths?.length ? (
                      <div className="bg-mist-green/55 p-4">
                        <h3 className="text-[12px] font-black uppercase tracking-[0.12em] text-xbox-green">
                          Why it ranks here
                        </h3>
                        <ul className="mt-3 grid gap-2">
                          {entry.strengths.map((item) => (
                            <li key={item} className="text-sm leading-6 text-graphite">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    {entry.watchFor?.length ? (
                      <div className="bg-bone p-4">
                        <h3 className="text-[12px] font-black uppercase tracking-[0.12em] text-rune-red">
                          Watch for
                        </h3>
                        <ul className="mt-3 grid gap-2">
                          {entry.watchFor.map((item) => (
                            <li key={item} className="text-sm leading-6 text-graphite">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}

export function FaqBlock({faqs}: {faqs?: FaqItem[]}) {
  if (!faqs?.length) {
    return null;
  }

  return (
    <section className="field-panel p-5">
      <h2 className="text-2xl font-black">FAQ</h2>
      <div className="mt-5 grid gap-3">
        {faqs.map((faq) => (
          <details key={faq.question} className="border border-black/10 bg-bone p-4">
            <summary className="cursor-pointer font-semibold">{faq.question}</summary>
            <p className="mt-3 text-sm leading-6 text-graphite">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function SourceNote({children}: {children?: string}) {
  if (!children) {
    return null;
  }

  return (
    <aside className="border border-black/10 bg-mist-green/60 p-4 text-sm leading-6 text-graphite">
      <strong className="text-ink-black">Source note:</strong> {children}
    </aside>
  );
}

export function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

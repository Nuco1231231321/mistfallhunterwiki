import type {EntityPage} from "@/lib/types";
import {Badge} from "@/components/ui/Badge";
import {Card} from "@/components/ui/Card";
import {ResponsiveTable} from "@/components/ui/ResponsiveTable";

type DatabaseListTemplateProps = {
  title: string;
  intro: string;
  entries: EntityPage[];
};

export function DatabaseListTemplate({title, intro, entries}: DatabaseListTemplateProps) {
  return (
    <>
      <section className="border-b border-ash-gray">
        <div className="site-shell py-10 md:py-14">
          <Badge tone="green">Database</Badge>
          <h1 className="mt-5 text-[34px] font-bold leading-tight md:text-[46px]">{title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-graphite">{intro}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="block">
              <span className="sr-only">Search</span>
              <input
                className="min-h-11 w-full border border-ash-gray px-3 text-sm"
                placeholder="Search entries"
                type="search"
              />
            </label>
            <button className="min-h-11 bg-ink-black px-4 text-[13px] font-bold uppercase tracking-[0.075em] text-pure-white">
              Filters
            </button>
          </div>
        </div>
      </section>
      <section className="site-shell py-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <Card
              key={entry.slug}
              href={`/${pluralize(entry.type)}/${entry.slug}`}
              title={entry.name}
              description={entry.summary}
              meta={entry.role}
              image={entry.image}
            />
          ))}
        </div>
      </section>
      <section className="site-shell py-2">
        <ResponsiveTable
          items={entries}
          cardTitle={(entry) => entry.name}
          columns={[
            {key: "name", header: "Name", render: (entry) => entry.name},
            {key: "role", header: "Role", render: (entry) => entry.role ?? "Guide"},
            {key: "difficulty", header: "Difficulty", render: (entry) => entry.difficulty ?? "Varies by route"},
            {key: "summary", header: "Summary", render: (entry) => entry.summary}
          ]}
        />
      </section>
    </>
  );
}

function pluralize(type: EntityPage["type"]) {
  if (type === "class") {
    return "classes";
  }
  if (type === "boss") {
    return "bosses";
  }
  return `${type}s`;
}

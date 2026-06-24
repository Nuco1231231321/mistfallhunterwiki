import Image from "next/image";
import {Link} from "@/i18n/navigation";
import {mainNavigation} from "@/content/navigation";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-ash-gray">
      <div className="site-shell py-10">
        <div className="grid gap-8 md:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-2 font-bold">
              <Image src="/logo-mark.svg" alt="" width={28} height={28} className="h-7 w-7 shrink-0" aria-hidden="true" />
              Mistfall Hunter Wiki
            </div>
            <p className="mt-3 max-w-md text-sm leading-6 text-graphite">
              Source-aware guides for Mistfall Hunter classes, builds, weapons, maps,
              bosses, and resources.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link className="block min-h-11 py-2 text-sm text-steel hover:text-ink-black hover:underline" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-8 text-xs text-steel">
          Mistfall Hunter Wiki is an independent guide site. Game names and assets belong to their respective owners.
        </p>
      </div>
    </footer>
  );
}

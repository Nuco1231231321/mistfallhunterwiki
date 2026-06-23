import {useTranslations} from "next-intl";
import {Link} from "@/i18n/navigation";
import {mainNavigation} from "@/content/navigation";

export function SiteHeader() {
  const t = useTranslations("site");

  return (
    <header className="sticky top-0 z-50 border-b border-pure-white/10 bg-ink-black/92 text-pure-white backdrop-blur">
      <div className="site-shell flex min-h-14 items-center justify-between gap-3">
        <Link href="/" className="flex min-h-11 items-center gap-3 font-black text-pure-white">
          <span className="grid h-7 w-7 place-items-center bg-xbox-green text-[11px] text-pure-white" aria-hidden="true">
            MH
          </span>
          <span className="text-sm tracking-normal sm:text-base">{t("name")}</span>
        </Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center px-3 text-[13px] font-bold text-pure-white/70 hover:text-volt-lime"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <nav aria-label="Quick sections" className="border-t border-pure-white/10 lg:hidden">
        <div className="flex gap-1 overflow-x-auto px-3 py-2 [scrollbar-width:none]">
          {mainNavigation.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-11 shrink-0 items-center border border-pure-white/14 bg-pure-white/[0.05] px-3 text-[12px] font-bold uppercase tracking-[0.12em] text-volt-lime"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

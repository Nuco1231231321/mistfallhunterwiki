import {Link} from "@/i18n/navigation";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "dark";
};

export function ButtonLink({href, children, variant = "primary"}: ButtonLinkProps) {
  const variants = {
    primary:
      "bg-volt-lime text-ink-black hover:bg-caution-yellow focus-visible:outline-volt-lime",
    ghost:
      "border border-current/30 bg-transparent text-current hover:border-volt-lime hover:text-volt-lime",
    dark:
      "border border-pure-white/18 bg-pure-white/[0.06] text-pure-white hover:border-volt-lime hover:text-volt-lime focus-visible:outline-volt-lime"
  };

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center px-4 py-2 text-[13px] font-black uppercase tracking-[0.12em] transition-colors ${variants[variant]}`}
    >
      {children}
      <span aria-hidden="true" className="ml-2">
        &gt;
      </span>
    </Link>
  );
}

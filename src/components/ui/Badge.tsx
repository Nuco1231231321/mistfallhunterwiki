type BadgeProps = {
  children: React.ReactNode;
  tone?: "yellow" | "green" | "dark";
};

export function Badge({children, tone = "yellow"}: BadgeProps) {
  const tones = {
    yellow: "bg-caution-yellow text-ink-black",
    green: "bg-xbox-green text-pure-white",
    dark: "bg-ink-black text-pure-white"
  };

  return (
    <span className={`inline-flex px-2 py-1 text-[11px] font-black uppercase tracking-[0.14em] ${tones[tone]}`}>
      {children}
    </span>
  );
}

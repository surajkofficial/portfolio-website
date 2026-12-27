type StatCardProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel: string;
};

export function StatCard({ value, suffix = "", prefix = "", label, sublabel }: StatCardProps) {
  return (
    <div className="border-b border-border py-5 text-left sm:border-b-0 sm:px-5 sm:py-3 lg:border-r lg:border-border last:border-b-0 last:lg:border-r-0">
      <div
        className="font-serif text-[44px] font-medium leading-none tracking-[-0.03em] text-primary tabular-nums sm:text-5xl"
        aria-label={`${label}: ${prefix}${value}${suffix}`}
      >
        {prefix}
        {value}
        <span className="text-accent">{suffix}</span>
      </div>
      <p className="mt-3 text-sm font-semibold leading-snug text-primary">{label}</p>
      <p className="mt-1 text-xs leading-5 text-secondary">{sublabel}</p>
    </div>
  );
}

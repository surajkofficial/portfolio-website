type StatCardProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel: string;
};

export function StatCard({ value, suffix = "", prefix = "", label, sublabel }: StatCardProps) {
  return (
    <div className="px-6 py-4 text-center md:border-r md:border-border last:md:border-r-0">
      <div className="font-jakarta text-5xl font-extrabold leading-none text-blue" aria-label={`${label}: ${prefix}${value}${suffix}`}>
        {prefix}
        {value}
        {suffix}
      </div>
      <p className="mt-4 font-bold leading-tight text-primary">{label}</p>
      <p className="mt-1 text-sm leading-6 text-secondary">{sublabel}</p>
    </div>
  );
}

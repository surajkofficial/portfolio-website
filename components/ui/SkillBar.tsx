type SkillBarProps = {
  label: string;
  value: number;
};

export function SkillBar({ label, value }: SkillBarProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm font-semibold">
        <span>{label}</span>
        <span className="text-secondary">{value}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-[#e8f0fe]" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
        <div className="h-full rounded-full bg-blue" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

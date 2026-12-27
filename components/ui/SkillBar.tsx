type SkillBarProps = {
  label: string;
  value: number;
};

export function SkillBar({ label, value }: SkillBarProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-primary">{label}</span>
        <span className="text-xs font-semibold text-secondary tabular-nums">{value}%</span>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-bg-alt"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <div className="h-full rounded-full bg-[#141413]" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

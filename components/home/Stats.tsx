import { StatCard } from "@/components/ui/StatCard";

export function Stats() {
  return (
    <section className="border-b border-border bg-bg-alt/45 py-8 md:py-10" aria-label="Career statistics">
      <div className="site-container grid sm:grid-cols-2 lg:grid-cols-4">
        <StatCard value={340} suffix="%" label="Avg. organic traffic growth" sublabel="across managed accounts" />
        <StatCard value={38} suffix="%" label="Avg. CPA reduction" sublabel="Google & Meta campaigns" />
        <StatCard value={244} suffix="K+" label="Peak AI Short views" sublabel="viral storytelling on YouTube" />
        <StatCard value={10} suffix="+" label="Client websites managed" sublabel="B2B and B2C brands" />
      </div>
    </section>
  );
}

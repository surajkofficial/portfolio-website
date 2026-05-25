import { StatCard } from "@/components/ui/StatCard";

export function Stats() {
  return (
    <section className="bg-bg-alt py-16" aria-label="Career statistics">
      <div className="site-container grid gap-6 rounded-2xl bg-white p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        <StatCard value={340} suffix="%" label="Avg. Organic Traffic Growth" sublabel="across managed accounts" />
        <StatCard value={10} suffix="+" label="Client Websites Managed" sublabel="B2B and B2C brands" />
        <StatCard value={4} suffix="+" label="Years of Hands-On Experience" sublabel="agency + independent" />
        <StatCard value={38} suffix="%" label="Avg. CPA Reduction" sublabel="Google & Meta campaigns" />
      </div>
    </section>
  );
}

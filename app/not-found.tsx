import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="site-container flex min-h-[65vh] flex-col items-start justify-center py-20">
      <p className="label tabular-nums">404</p>
      <h1 className="heading-display mt-4 max-w-2xl text-4xl sm:text-5xl md:text-6xl">
        This page isn&apos;t here.
      </h1>
      <p className="mt-5 max-w-xl text-base leading-7 text-secondary sm:text-lg">
        The link may be outdated or moved. Head back to the portfolio, explore services, or read the latest Growth Logs.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">
          <ArrowLeft size={16} aria-hidden="true" /> Back home
        </Button>
        <Button href="/services" variant="secondary">
          Services <ArrowUpRight size={15} aria-hidden="true" />
        </Button>
        <Button href="/growth-logs" variant="ghost">
          Growth Logs
        </Button>
      </div>
    </section>
  );
}

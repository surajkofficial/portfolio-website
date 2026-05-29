"use client";

import { useEffect, useRef, useState } from "react";

type StatCardProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel: string;
};

export function StatCard({ value, suffix = "", prefix = "", label, sublabel }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      let frame = 0;
      const frames = 38;
      const animate = () => {
        frame += 1;
        setDisplay(Math.round((value * frame) / frames));
        if (frame < frames) requestAnimationFrame(animate);
      };

      setDisplay(0);
      requestAnimationFrame(animate);
      observer.disconnect();
    }, { rootMargin: "-80px" });

    observer.observe(element);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="px-6 py-4 text-center md:border-r md:border-border last:md:border-r-0">
      <div className="font-jakarta text-5xl font-extrabold leading-none text-blue" aria-label={`${label}: ${prefix}${value}${suffix}`}>
        {prefix}
        {display}
        {suffix}
      </div>
      <p className="mt-4 font-bold leading-tight text-primary">{label}</p>
      <p className="mt-1 text-sm leading-6 text-secondary">{sublabel}</p>
    </div>
  );
}

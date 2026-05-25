"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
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
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1200, bounce: 0 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => spring.on("change", (latest) => setDisplay(Math.round(latest))), [spring]);

  return (
    <motion.div ref={ref} className="px-6 py-4 text-center md:border-r md:border-border last:md:border-r-0">
      <div className="font-jakarta text-5xl font-extrabold leading-none text-blue">
        {prefix}
        {display}
        {suffix}
      </div>
      <p className="mt-4 font-bold leading-tight text-primary">{label}</p>
      <p className="mt-1 text-sm leading-6 text-secondary">{sublabel}</p>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";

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
      <div className="h-3 overflow-hidden rounded-full bg-[#e8f0fe]">
        <motion.div
          className="h-full rounded-full bg-blue"
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

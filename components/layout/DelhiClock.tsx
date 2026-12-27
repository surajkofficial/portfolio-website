"use client";

import { useEffect, useState } from "react";

function formatIST() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date());
}

export function DelhiClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    setTime(formatIST());
    const id = window.setInterval(() => setTime(formatIST()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <span
      className="hidden items-center gap-1.5 rounded-full border border-border bg-white/75 px-3 py-1 font-mono text-[11px] font-medium text-secondary tabular-nums xl:inline-flex"
      aria-label={`Current time in Delhi: ${time} IST`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden="true" />
      DEL · {time} IST
    </span>
  );
}

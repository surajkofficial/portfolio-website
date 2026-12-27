const items = [
  "Technical SEO",
  "Generative Engine Optimization (GEO)",
  "Google Ads & ROAS",
  "Meta Performance",
  "AI Video Storytelling",
  "Content Architecture",
  "GA4 & Looker Studio",
  "Delhi → Germany · Australia · UAE"
];

export function MarqueeBand() {
  const repeated = [...items, ...items];

  return (
    <div
      className="marquee-wrapper overflow-hidden border-y border-[#111110] bg-[#111110] py-4 text-[#f9f8f3]"
      aria-label="Core specialties"
    >
      <div className="marquee-track items-center gap-8 pr-8">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 whitespace-nowrap font-serif text-lg font-normal italic tracking-[-0.01em] text-[#f9f8f3]/90 sm:text-xl"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

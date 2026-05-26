import site from "@/data/site.json";

export const internationalLanguages = {
  "x-default": site.url,
  "en-IN": site.url,
  "en-AU": site.url,
  "en-AE": site.url,
  "en-DE": site.url
};

export function canonicalUrl(path = "") {
  const cleanPath = path === "/" ? "" : path;
  return `${site.url}${cleanPath}`;
}

export function languageAlternates(path = "") {
  const url = canonicalUrl(path);
  return Object.fromEntries(
    Object.keys(internationalLanguages).map((locale) => [locale, url])
  );
}

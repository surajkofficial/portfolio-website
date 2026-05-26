import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sourcePath = process.argv[2];

if (!sourcePath) {
  console.error("Usage: npm run new:post -- content/my-post.md");
  process.exit(1);
}

const inputPath = path.resolve(root, sourcePath);
const articlesPath = path.join(root, "data", "articles.json");
const raw = fs.readFileSync(inputPath, "utf8");
const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);

if (!match) {
  console.error("Missing front matter. Copy content/growth-log-template.md and fill the fields.");
  process.exit(1);
}

const meta = Object.fromEntries(
  match[1]
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const index = line.indexOf(":");
      const key = line.slice(0, index).trim();
      const value = line.slice(index + 1).trim().replace(/^"|"$/g, "");
      return [key, value];
    })
);

const required = ["title", "category", "excerpt", "date", "readTime"];
const missing = required.filter((key) => !meta[key]);

if (missing.length) {
  console.error(`Missing required fields: ${missing.join(", ")}`);
  process.exit(1);
}

const categoryStyles = {
  "AI Workflows": ["#1a73e8", "#e8f0fe"],
  "SEO Journey": ["#34a853", "#e6f4ea"],
  "Build Logs": ["#ea4335", "#fce8e6"],
  "LinkedIn & Branding": ["#9334e6", "#f3e8fd"],
  "Career Notes": ["#f29900", "#fef7e0"]
};

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${value}T00:00:00Z`));
}

const articles = JSON.parse(fs.readFileSync(articlesPath, "utf8"));
const slug = meta.slug || slugify(meta.title);
const [categoryColor, categoryBg] = categoryStyles[meta.category] ?? ["#1a73e8", "#e8f0fe"];
const featured = meta.featured === "true";

if (articles.some((article) => article.slug === slug)) {
  console.error(`An article with slug "${slug}" already exists.`);
  process.exit(1);
}

if (featured) {
  for (const article of articles) {
    article.featured = false;
  }
}

articles.unshift({
  slug,
  title: meta.title,
  category: meta.category,
  categoryColor,
  categoryBg,
  emoji: meta.emoji || "",
  date: meta.date,
  dateFormatted: formatDate(meta.date),
  updated: meta.updated || meta.date,
  readTime: meta.readTime,
  featured,
  excerpt: meta.excerpt,
  keywords: meta.keywords ? meta.keywords.split(",").map((keyword) => keyword.trim()).filter(Boolean) : undefined,
  content: match[2].trim()
});

fs.writeFileSync(articlesPath, `${JSON.stringify(articles, null, 2)}\n`);
console.log(`Added Growth Log: ${meta.title}`);
console.log(`URL: /growth-logs/${slug}`);

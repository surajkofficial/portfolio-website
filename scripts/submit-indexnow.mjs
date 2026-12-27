import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const site = JSON.parse(fs.readFileSync(path.join(root, "data", "site.json"), "utf8"));
const articles = JSON.parse(fs.readFileSync(path.join(root, "data", "articles.json"), "utf8"));
const servicesSource = fs.readFileSync(path.join(root, "lib", "services.ts"), "utf8");
const serviceSlugs = Array.from(servicesSource.matchAll(/slug:\s*"([^"]+)"/g), (match) => match[1]);

const key = "7b8f4d6a9c2e41f0a5d3b6c8e9f10234";
const host = new URL(site.url).host;
const keyLocation = `${site.url}/indexnow-key.txt`;
const silent = process.argv.includes("--silent");
const paths = [
  "/",
  "/about",
  "/services",
  "/growth-logs",
  ...serviceSlugs.map((slug) => `/services/${slug}`),
  ...articles.map((article) => `/growth-logs/${article.slug}`)
];
const urlList = paths.map((routePath) => `${site.url}${routePath === "/" ? "" : routePath}`);

async function submitIndexNow() {
  try {
    const response = await fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation, urlList })
    });

    if (!silent) {
      console.log(`IndexNow submitted ${urlList.length} URLs: ${response.status} ${response.statusText}`);
    }
  } catch (error) {
    if (!silent) {
      console.warn(`IndexNow submission skipped: ${error.message}`);
    }
  }
}

await submitIndexNow();

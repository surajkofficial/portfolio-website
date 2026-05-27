# Suraj Kumar Chandravanshi Portfolio

Production portfolio for Suraj Kumar Chandravanshi, built with Next.js 14 App Router, Tailwind CSS, Framer Motion, and a JSON-powered no-code Growth Logs CMS.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## How To Publish A New Blog Post In 5 Minutes

Beginner method:

1. Open `content/WRITE_YOUR_BLOG_HERE.md`.
2. Replace the sample text with your post.
3. Save the file.
4. Double-click `POST_GROWTH_LOG.bat`.
5. Type `Y` when it asks if you want to publish online.

Detailed guide: `BLOG_POSTING_FOR_BEGINNERS.md`.

Developer method:

1. Copy `content/growth-log-template.md` and rename it, for example `content/my-seo-case-study.md`.
2. Edit the fields between the `---` lines.
3. Write the article below the second `---`.
4. Run:

```bash
npm run new:post -- content/my-seo-case-study.md
```

5. Preview locally:

```bash
npm run dev
```

6. Commit and push. Vercel deploys the new Growth Log automatically.

No HTML, CSS, or React component changes are needed for a new Growth Log.

## How To Edit An Existing Growth Log

1. Open `data/articles.json`.
2. Search for the article `slug`, for example `seo-ranking-case-study`.
3. Edit `title`, `excerpt`, `content`, `date`, `updated`, `readTime`, `featured`, or `keywords`.
4. Keep `slug` unchanged unless you also want the public URL to change.
5. Run `npm run build` before pushing.

## IndexNow

The site has an IndexNow key at `/indexnow-key.txt`.

After publishing or editing posts, you can notify IndexNow manually:

```bash
npm run submit:indexnow
```

Production builds also run a safe post-build submission. If IndexNow is temporarily unavailable, the build continues.

## Growth Log SEO Writing Checklist

- Start with `## Quick Summary` so readers and AI answer engines can understand the article fast.
- Use descriptive headings that match real questions people search.
- Add original examples, numbers, screenshots, or lessons from your own work.
- Keep one clear idea per section.
- Add `keywords` in `data/articles.json` when the article targets a specific topic cluster.
- Use `updated` when you refresh an old article so the sitemap and schema show the correct modified date.

## Design System

- Display font: Plus Jakarta Sans
- Body font: Inter
- Primary color: `#1a73e8`
- Text: `#1f1f1f`
- Secondary text: `#5f6368`
- Background alternate: `#f8f9fa`
- Border: `#e8eaed`
- Card radius: `16px`
- Site max width: `1280px`
- Desktop section padding: `96px`
- Mobile section padding: `56px`

## Content Sources

- Main site metadata: `data/site.json`
- Blog CMS: `data/articles.json`
- Shared components: `components/`
- App routes: `app/`

## Deployment

Deploy to Vercel as a Next.js project.

Recommended settings:

- Framework preset: Next.js
- Build command: `npm run build`
- Output directory: `.next`
- Install command: `npm install`

The site statically generates all Growth Logs from `data/articles.json`.

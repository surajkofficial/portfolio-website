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

1. Open `data/articles.json`.
2. Copy one existing article object.
3. Paste it at the top of the array.
4. Change `slug`, `title`, `category`, `emoji`, `date`, `dateFormatted`, `readTime`, `excerpt`, and `content`.
5. Write the article body as Markdown in the `content` field.
6. Save, commit, and push. Vercel deploys the new article automatically.

No HTML, CSS, or React component changes are needed for a new Growth Log.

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

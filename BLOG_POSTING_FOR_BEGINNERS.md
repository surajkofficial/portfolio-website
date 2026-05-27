# Growth Log Posting Guide For Beginners

Use this guide every time you want to publish a new Growth Log.

## The Short Version

1. Open `content/WRITE_YOUR_BLOG_HERE.md`.
2. Replace the sample title, excerpt, date, and article text.
3. Save the file.
4. Double-click `POST_GROWTH_LOG.bat`.
5. Choose `Y` when it asks if you want to publish online.

That is it.

## What To Edit

At the top of the file you will see this:

```md
---
title: "Your Blog Title"
category: "SEO Journey"
excerpt: "Short summary of your article."
date: "2026-05-28"
readTime: "6 min read"
featured: false
---
```

Change only the words inside quotes.

Use one of these categories:

```txt
SEO Journey
AI Workflows
Build Logs
LinkedIn & Branding
Career Notes
```

Keep `featured: false` unless you want this post to become the main featured post.

## Best Article Structure For Google And AI Search

Use this format:

```md
## Quick Summary

Write 3-5 direct lines explaining the main answer.

## The Problem

Explain the real problem.

## What I Did

Explain your steps.

## Tools Used

Mention tools like Google Search Console, GA4, Ahrefs, SEMrush, Screaming Frog, ChatGPT, or Notion.

## Results

Add numbers, examples, lessons, or proof.

## My Takeaway

Say what you learned and what you would repeat.

## FAQs

### Question 1?

Answer clearly.
```

## How To Add Images

Put images here:

```txt
public/growth-logs/
```

Example:

```txt
public/growth-logs/local-seo-delhi-result.webp
```

Then add this line inside your article:

```md
![Google Search Console growth after local SEO work in Delhi](/growth-logs/local-seo-delhi-result.webp)
```

## Best Image Rules

- Use `.webp` for screenshots and blog images.
- Use `.jpg` only for photos.
- Use `.svg` only for logos/icons.
- Keep images under `200 KB` when possible.
- Use lowercase names.
- Use hyphens instead of spaces.

Good:

```txt
local-seo-delhi-ranking-growth.webp
```

Bad:

```txt
IMG 1234 FINAL.png
```

## What Not To Touch

Do not edit these unless you know what you are doing:

```txt
app/
components/
lib/
styles/
data/articles.json
```

The posting script updates `data/articles.json` for you.


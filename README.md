# Rajesh Rai — Portfolio

Personal portfolio, projects and blog. Plain JavaScript (ES modules), HTML and CSS — no framework.

**Non-technical editing:** see [ADMIN-GUIDE.md](ADMIN-GUIDE.md). Content lives in `content/*.json` and `content/posts/*.md` and is edited at `/admin`.

## Run it

```bash
npm start          # http://localhost:3000
```

(Needs Node 18+. The site must be served over http — opening `index.html` directly won't work because browsers block ES modules on `file://`.)

## Folder structure

```
portfolio/
├── index.html              Page shell (header, #app, footer)
├── server.js               Tiny dev server (no dependencies)
├── assets/images/          Cartoon illustration + favicon
├── css/
│   ├── base.css            Colour/font tokens, reset, typography
│   ├── layout.css          Header, hero, sections, footer
│   └── components.css      Buttons, cards, tags, timeline, blog prose
├── js/
│   ├── main.js             Entry point: routes + nav
│   ├── pages/              One module per page (home, projects, blog, 404)
│   ├── components/         Hero, sections, cards, footer
│   └── utils/              DOM helper, router, markdown, formatting
├── admin/                  No-code admin screen (index.html + config.yml forms)
├── content/                ← the content you edit (via /admin)
│   ├── site.json, experience.json, skills.json, credentials.json, projects.json
│   └── posts/              Blog posts (markdown) + generated index.json
└── scripts/                new-post.js, build-index.js
```

## Add a blog post

```bash
npm run new:post -- "My post title"   # creates content/posts/my-post-title.md
# write the post, then:
npm run posts                          # refreshes content/posts/index.json
```

Post header format:

```
---
title: My post title
date: 2026-11-21
tags: azure, networking
summary: One line shown on the blog list.
---
```

Markdown supported: `##`/`###` headings, **bold**, *italic*, `code`, links, lists, quotes, fenced code blocks.

## Add a project

Use the admin screen, or edit `content/projects.json` directly. Set `featured` to true to show it on the Home page.

## Update resume content

Home page text: `content/site.json`; jobs: `content/experience.json`; skills: `content/skills.json`; education & certificates: `content/credentials.json`.

## Deploy

Any static host works (GitHub Pages, Netlify, Cloudflare Pages, Azure Static Web Apps). Upload the folder as is. Routing uses `#/` URLs so no rewrite rules are needed. On Vercel set Build Command to `npm run build` (regenerates the blog list) and Output Directory to `.`.

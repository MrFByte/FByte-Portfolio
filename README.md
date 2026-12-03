# Farhan Mahmood — Portfolio

Personal portfolio of Farhan Mahmood, full stack developer (AI, LLMs & RAG, IoT).
Static site built with [Astro](https://astro.build). Live at
[farhanmahmood.online](https://farhanmahmood.online).

## Getting started

Requires Node 22.12 or newer (see `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321, also on your LAN for phone testing
npm run build     # type-check + build to dist/
npm run preview   # serve the built site locally
```

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, skills marquee, links to the pages below, contact form |
| `/journey/` | Timeline, newest first (2026 → 2022) |
| `/work/` | Projects with category filter |
| `/blog/` | Latest Medium posts |

Each page has its own title, description and canonical URL, and is listed in the
generated sitemap.

## Editing content

All copy lives in `src/data/`; components hold no content.

| File | What |
| --- | --- |
| `site.ts` | name, pitch, contact details, socials, nav, status gist, contact endpoint |
| `journey.ts` | timeline chapters, newest first |
| `projects.ts` | project cards (category drives the filter tabs) |
| `content.ts` | blog posts and marquee skills |

- **Portrait:** `src/assets/portrait.png`, a transparent cut-out. Replace the file to
  change it; Astro optimises it at build time.
- **Open-to-work pill:** edit `status.json` in the status gist. No redeploy needed.
- **Contact form:** posts JSON to the `portfolio-contact-link` serverless function,
  which forwards it to Discord.

## Structure

```
src/
  layouts/   BaseLayout (head, SEO, JSON-LD, theme), PageLayout (inner pages)
  pages/     index, journey, work, blog, 404
  components/
    layout/  Nav, ThemeToggle, Footer, NextPage
    ui/      Button, TextLink, TagList, Icon, SectionHeader
    hero/    Hero, StatusPill, HeroPortrait
    journey/ Journey, JourneyTrack, JourneyPanel
    work/    Work, FilterTabs, ProjectCard
    blog/    Blog, PostCard
    contact/ Contact, ContactInfo, ContactForm, FormField
    Explore.astro, Marquee.astro
  styles/    tokens.css (design tokens, light/dark), global.css
```

Every file stays under 300 lines.

## Deploying

Any static host works. Build command `npm run build`, output directory `dist`.
Vercel, Netlify and Cloudflare Pages detect Astro automatically.

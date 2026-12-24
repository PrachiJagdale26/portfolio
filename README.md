# Portfolio template

A personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS and Motion. It exports to static files, so it runs on Vercel or GitHub Pages with no server, database or API keys.

All personal content lives in `src/content/`. You never need to edit a component to change your details.

## Run it locally

You need Node.js 20.9 or newer.

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:3000.

Other commands:

| Command | What it does |
|---|---|
| `npm run check:content` | Lists every `{{PLACEHOLDER}}` and `REPLACE` still in `src/content/`, with file and line |
| `npm run typecheck` | Generates route types, then runs the TypeScript check |
| `npm run lint` | ESLint |
| `npm run build` | Production build. The static site is written to `out/` |

To preview the exported site, build it and serve `out/` with any static server, for example `npx serve out`.

## Folder map

```
src/
  app/                  Routes. Each folder is a page.
    page.tsx            Home: renders the sections listed in site.ts, in order
    work/               /work/ and /work/<slug>/ case studies
    about/ recognition/ writing/
    not-found.tsx       The 404 page
    layout.tsx          Fonts, theme script, metadata, JSON-LD, header and footer
    globals.css         Theme tokens (colours), type styles, motion keyframes
    og.png/route.tsx    Social preview image (/og.png), generated at build time
    sitemap.ts robots.ts icon.svg
  content/              ← Everything you edit. See below.
  components/
    ui/                 Small shared pieces: Button, Tag, SectionHeading, Reveal, Img, SmartLink, CountUp
    layout/             Header, ThemeToggle, SectionRail, Footer, PageIntro
    sections/           One file per home section (Hero, Proof, Experience, …)
    work/               WorkExplorer (search/filters), Shelf, ProjectCard
    extras/             Optional intro, visitor picker and FAQ panel
  lib/                  Helpers: link rules, date formatting, section numbering, persona store
public/
  images/               Portrait and project images
scripts/check-content.mjs
```

## Editing your content

Every field in every content file has a comment saying what goes there and where to find it (resume, GitHub or project notes). Types are in `src/content/types.ts`; the type check catches a missing or misspelt field.

| File | What it holds |
|---|---|
| `site.ts` | Site URL, SEO title and description, accent colour, section on/off switches, optional features, section headlines, the contact word |
| `profile.ts` | Name, roles, availability, location, bio, portrait, resume, email, social links |
| `stats.ts` | Up to four numbers for the Proof section, plus the names in the scrolling marquee |
| `experience.ts` | Jobs, newest first |
| `projects.ts` | Projects and their case-study content. `featured: true` puts one on the home page |
| `principles.ts` | Three or four "how I work" principles |
| `testimonials.ts` | Quotes. An empty list hides the testimonial card |
| `skills.ts` | Skill groups, shown as pills |
| `tools.ts` | Up to three open-source projects or tools |
| `education.ts` | Degrees (About page) |
| `recognition.ts` | Awards and publications. An empty list hides the nav item |
| `writing.ts` | Articles. An empty list hides the section and nav item |
| `faq.ts` | Prepared answers for the optional FAQ panel |

The template's files build their placeholder entries with small helper functions (`job(1, …)`, `project(1, …)`). Replace them with plain objects as you fill them in. The comment at the top of each file lists the fields.

**Links.** A URL that is empty, still contains `{{`, or points at `example.com` renders as a dimmed, inactive label, never a broken link. So you can fill links in one at a time.

**Resume.** Put the PDF at `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` in `profile.ts`.

**Images.** Put them in `public/images/` and reference them as `/images/your-file.jpg`. See `CONTENT_CHECKLIST.md` for sizes.

When you think you're done, run `npm run check:content`. It exits with an error while anything is left, so you can also use it as a CI gate.

## Changing the accent colour

Edit `accent` in `src/content/site.ts`. There are four values because the colour has to stay readable in both themes:

- `dark` / `light`: fills (primary buttons, progress bars, the hero shape). White text sits on these, so keep them dark enough for 4.5:1 contrast with white.
- `textDark` / `textLight`: accent-coloured text. `textDark` must be light enough to read on `#0b0c0f`; `textLight` dark enough to read on `#f5f3ee`.

The other theme colours are CSS variables at the top of `src/app/globals.css`.

## Changing fonts

Fonts load through `next/font/google` in `src/app/layout.tsx`:

- `Geist`: headlines and body (`--font-geist-sans`)
- `Fraunces`: your name, quotes and italic emphasis (`--font-fraunces`)
- `Geist_Mono`: labels, nav, dates (`--font-geist-mono`)

To swap one, import a different font from `next/font/google`, keep the same `variable` name, and nothing else needs to change. The Tailwind names (`font-display`, `font-serif`, `font-mono`) are mapped in the `@theme` block of `globals.css`.

## Adding, removing or reordering sections

In `src/content/site.ts`, `sections` lists the home sections in display order. Set `enabled: false` to hide one, or move a line to reorder. Section numbers (`01 / PROOF`), the section rail and the hero's scroll cue all update automatically. A section also hides itself if its content file is empty.

To add a brand-new section:

1. Add its id to the `SectionId` type in `src/content/types.ts`.
2. Add its copy to `site.copy` and a line to `site.sections`.
3. Create `src/components/sections/YourSection.tsx`. Give the `<section>` the same `id` and accept a `number` prop. Copy `Skills.tsx` as a starting point.
4. Add it to the `render` map in `src/app/page.tsx` and to `hasContent` in `src/lib/sections.ts`.

## Optional features

All three are off by default. Turn them on in `site.features`:

- `intro`: a kinetic-type intro made from your roles. Under 3 seconds, skippable, once per browser session. Adds a "Watch intro" button to the header.
- `visitorPicker`: a "Who's viewing?" screen. The choice changes the hero summary (`profile.personaSummaries`), the button order (`site.heroButtonOrder`) and a faint background tint. It is saved in localStorage, and the page works fully without a choice.
- `faq`: a floating FAQ button that opens a searchable panel of the answers in `faq.ts`. It is labelled as prepared answers, not AI.

Visitors with "reduce motion" turned on never see the intro, marquee, count-up, role rotation or testimonial auto-advance.

## Deploying

The build is a static export (`output: "export"`), so `out/` is the whole site.

### Vercel (this site)

Live at `https://prachijagdale-portfolio.vercel.app`, which is already set as `url` in `site.ts`.

1. Push the project to a GitHub repository.
2. In Vercel, choose **Add New → Project**, import the repository, name the project `prachijagdale-portfolio` and keep the detected Next.js settings.
3. Deploy. Every push to `main` deploys again. If you later add a custom domain, update `url` in `site.ts`.

### GitHub Pages (not used)

The GitHub Pages workflow was removed so the site deploys only to Vercel. To use Pages instead, add a workflow that runs `npm ci` and `npm run build` with `NEXT_PUBLIC_BASE_PATH` set from `actions/configure-pages`, uploads `out/` with `actions/upload-pages-artifact`, and deploys it with `actions/deploy-pages`. Then add an empty `public/.nojekyll` and set **Settings → Pages → Source** to **GitHub Actions**.

**basePath.** A project site is served from `https://username.github.io/repo/`, so every URL needs the `/repo` prefix. The workflow reads it from `actions/configure-pages` and passes it to the build as `NEXT_PUBLIC_BASE_PATH`. `next.config.ts` uses it as `basePath`, and `asset()` in `src/lib/links.ts` adds it to image and file URLs. For a user site (`username.github.io`) or a custom domain the prefix is empty and nothing changes.

Set `site.url` to the full address, including `/repo` for a project site.

To test the prefixed build locally:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/repo"; npm run build; Remove-Item Env:NEXT_PUBLIC_BASE_PATH
```

## Notes

- The footer year is the year of the last build. It updates the next time you deploy.
- The light/dark choice is saved in localStorage and applied by a small inline script before first paint, so there is no theme flash.
- On Windows, `next build` currently writes the client-navigation prefetch files into nested folders (a path-separator issue in Next.js 16.5), so a local static preview logs some 404s for `__next.*.txt` files. Pages still load and navigate. Builds on Linux, which is what Vercel and GitHub Actions use, are not affected.

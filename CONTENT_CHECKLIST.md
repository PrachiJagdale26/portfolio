# Content checklist

Everything to prepare before filling in `src/content/`. Items marked *(optional)* can be left out: the related section or element hides itself when empty.

Only use facts you can back up. No estimated metrics, invented clients or made-up testimonials.

## From your resume

- [ ] First and last name
- [ ] 2–4 role titles for the rotating hero line (e.g. your target role, your current title)
- [ ] Target role, for the page title and search results
- [ ] One line on what you're open to (role type, start date)
- [ ] City and country
- [ ] Current role ("Now") and focus area ("Focus"), a few words each
- [ ] Short bio, under 45 words, first person
- [ ] Longer bio for the About page, 2–3 short paragraphs *(optional)*
- [ ] Public email address. Not your phone number or home address.
- [ ] Each job, newest first: company, role, start and end month, location, 1–3 project or domain names, a one-line theme, 2–3 sentence description, measured highlights *(optional)*, 3–5 tags, company website *(optional)*
- [ ] Education: school, degree, dates, a detail line *(optional)*
- [ ] Skills, grouped into 2–4 categories
- [ ] Awards, scholarships, publications, certifications *(optional)*
- [ ] Up to four real numbers for the Proof section, each with a short label *(optional)*
- [ ] Names for the marquee: companies, universities, clients or technologies *(optional)*
- [ ] The resume PDF itself, saved as `public/resume.pdf`. Remove your phone number and home address from this copy, since anyone can download it.

## From GitHub

- [ ] Profile URL
- [ ] For each project you'll feature: repository URL, live demo URL *(optional)*, tech stack, and the README to work from
- [ ] Up to three open-source tools or packages you've published: type, name, one-line description, link *(optional)*

## For each project

- [ ] Slug: short, lowercase, dashes (e.g. `exam-scheduler`)
- [ ] Title, year, category (keep categories to 2–4 across all projects), company or "Personal"
- [ ] Summary, under 25 words: what it is
- [ ] Outcome, one line: a measured result, or what it does if there is none
- [ ] Your role and the timeline
- [ ] Problem, approach and result: a short paragraph each
- [ ] Whether it appears on the home page (`featured`)

## Writing and voice

- [ ] Section headlines and intros in `site.ts` (Proof, Experience, Work, How I work, Skills, Writing, Contact)
- [ ] 3–4 working principles, each a title and one sentence
- [ ] Testimonials, with permission: quote, closing line, name, role, company, profile link *(optional; card hides when empty)*
- [ ] Articles you've published: title, excerpt, date, reading time, URL *(optional; section hides when empty)*
- [ ] FAQ answers, if you turn on the FAQ panel *(optional)*
- [ ] Hero summaries for recruiters, hiring managers and engineers, if you turn on the visitor picker *(optional)*

## Images

| Image | Where | Size | Notes |
|---|---|---|---|
| Portrait | `public/images/portrait.png` | about 1200 × 1500 px | Transparent PNG cut-out works best; it sits over the accent shape. Under 400 KB. |
| Project covers | `public/images/projects/<slug>.jpg` | 1600 × 1000 px (16:10) | JPG or WebP, under 300 KB each |
| Project gallery | `public/images/projects/<slug>-1.jpg` … | 1600 × 1000 px | *(optional)* Screenshots work well |
| Article thumbnails | `public/images/writing/<name>.jpg` | 1200 × 800 px (3:2) | *(optional)* |
| Testimonial photos | `public/images/people/<name>.jpg` | 160 × 160 px, square | *(optional)* Initials show otherwise |
| Favicon | `src/app/icon.svg` | square SVG | *(optional)* Replace the default mark |

Write alt text for every image: describe what's in it, not "screenshot".

## Before you deploy

- [ ] Set `site.url` to your real address
- [ ] `npm run check:content` reports nothing left
- [ ] `npm run build` succeeds
- [ ] Click every link once in the built site

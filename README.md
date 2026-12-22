# SHOULZDEV: portfolio of Aderiye Oluwasola Michael

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in what you need (all optional for local dev)
npm run dev                  # http://localhost:3000
```

Production check: `npm run build && npm start`. Type check: `npm run typecheck`.

## Where to edit content

Everything personal lives in `src/data/`: no component edits needed.

| File | What it controls |
| --- | --- |
| `site.ts` | Name, links, public email, **availability indicator** (`show`, `status`, `label`) |
| `skills.ts` | Skills and their status: `using` / `learning` / `exploring` |
| `projects.ts` | Projects and case studies (see below) |
| `journey.ts` | Engineering-journey milestones (undated; add `phase` for dates) |
| `experience.ts` | Experience, education, training, certifications |

### Adding a project
Copy an object in `projects.ts`, set `status: "published"` and fill the fields. A case-study page appears at
`/projects/<slug>` automatically, and the card appears in the Projects section. Empty sections render as
"Awaiting details" rather than invented text. For screenshots, see below.

### Kovalent screenshots
Save images into `public/projects/kovalent/` named **`dashboard`**, **`planner`** and **`ai-workspace`**
(`.png`, `.jpg` or `.webp`; 16:10, ideally 1600x1000). Each one that exists is shown automatically as a tab on the
case study page (the first becomes the project card cover). Ones that don't exist are simply not shown.
Until any are added, a labelled illustration ("not a screenshot") is used. Before adding screenshots, hide or
blur real student names, emails and any other personal data.

### Things marked as placeholders on purpose
Project slots, the internship slot, further courses and certifications are visibly marked **Placeholder** and
nothing is claimed for them. Dates and formal job titles are intentionally left out until verified.

### Adding experience, internships and certifications
Edit `src/data/experience.ts`: copy an entry, set `kind` to `experience`, `education`, `training` or
`certifications`, and replace the placeholder text. Add `period` only once the dates are verified.

### Kovalent case study
The content in `src/data/projects.ts` was checked against the real Kovalent codebase (stack, document handling,
validation, rate limiting, etc.). It deliberately omits the AI provider/model, secrets and internal admin tooling.
Add screenshots as described above once you have images you are happy to make public.

## CV download
The CV buttons serve `public/Aderiye-Oluwasola-Michael-CV.pdf`. It is **public** and includes your phone number,
email, GitHub and LinkedIn (all clickable). Anyone, including scrapers, can read those details. To update it,
replace that file, or set `cv: ""` in `src/data/site.ts` to hide the buttons.

## Contact form setup (required for it to actually send)

The form posts to `/api/contact`, which validates input (shared client/server rules), has a honeypot and a basic
rate limit, and sends via the [Resend](https://resend.com) REST API. Until configured, the form tells visitors it
is not connected and points them to LinkedIn; it never pretends to send.

1. Create a Resend account, verify a sending domain, and create an API key.
2. Set these environment variables (`.env.local` locally, project settings on your host):
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`: the inbox that receives messages
   - `CONTACT_FROM_EMAIL`: e.g. `ShoulzDev <contact@your-domain.com>` (must be on the verified domain)
3. Optional: `NEXT_PUBLIC_CONTACT_EMAIL` shows a public mailto link in the contact section. Left empty, no email is displayed.

> The in-memory rate limit is per server instance. For heavy traffic on serverless, add a KV-based limiter or CAPTCHA.

## Deploy (Vercel, recommended)

1. Push this folder to a GitHub repository.
2. Import it at vercel.com/new (framework auto-detected: Next.js).
3. Add the environment variables above, plus `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (used for canonical URLs, sitemap and social previews).
4. Deploy, then attach your domain.

Any Node host works too: `npm run build && npm start`.

## Structure

```
src/
  app/            routes, layout, SEO (sitemap, robots, OG image), /api/contact, /projects/[slug]
  components/
    sections/     Hero, About, Skills, Projects, Journey, Beyond, Experience, Contact
    ui/           Reveal, SectionHeading, icons
    Terminal.tsx  the interactive hero shell     ProjectCard / ProjectVisual  reusable case-study UI
  data/           all editable content
  lib/contact.ts  validation shared by form and API
```

## Accessibility and performance notes
- Semantic landmarks, skip link, visible focus states, labelled form fields with inline errors, ARIA tabs and a focus-trapped mobile menu.
- All motion respects `prefers-reduced-motion` (Framer `MotionConfig`, CSS fallback, loader and cursor disabled).
- Skill and project status never rely on colour alone (distinct glyphs + text).
- Statically generated pages, self-hosted fonts via `next/font`, no extra runtime dependencies beyond the preferred stack.

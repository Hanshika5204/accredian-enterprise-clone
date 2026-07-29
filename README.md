# Accredian Enterprise — Partial Clone

A partial clone of the [Accredian Enterprise](https://enterprise.accredian.com/) landing
page, built with **Next.js (App Router)** and **Tailwind CSS** as a Full Stack Developer
Intern assignment.

> This is an unofficial, educational recreation built for an internship assignment.
> It is not affiliated with or endorsed by Accredian.

## Live Demo & Repo

- Live (Vercel): `ADD_YOUR_DEPLOYED_LINK_HERE`
- GitHub: `ADD_YOUR_REPO_LINK_HERE`

## Tech Stack

- **Framework:** Next.js 14 (App Router, functional components + hooks)
- **Styling:** Tailwind CSS
- **API:** Next.js Route Handler (`/app/api/lead/route.js`) — mock backend for the
  lead-capture form (bonus feature)
- **Deployment:** Vercel

## Project Structure

```
app/
  api/
    lead/route.js       # POST /api/lead — validates + "stores" a lead (mock)
  components/
    Navbar.js            # Sticky, responsive nav with mobile hamburger menu
    Hero.js               # Landing hero section
    Stats.js               # "Numbers behind our success" stat cards
    Specializations.js     # Domain/program cards grid
    HowItWorks.js           # 4-step process section
    Analytics.js             # Value-proposition / feature grid (dark section)
    Testimonials.js           # Client testimonial cards
    LeadForm.js                 # Controlled form, calls /api/lead
    Contact.js                   # Wraps LeadForm with supporting copy
    Footer.js                     # Site footer with link columns
  globals.css            # Tailwind directives + a few reusable utility classes
  layout.js               # Root layout (Navbar + Footer wrap every page)
  page.js                   # Assembles all sections for the landing page
```

Every section is its own component so they can be reordered, reused, or dropped
into other pages without touching layout code. Content (stats, specializations,
steps, testimonials) is stored as simple JS arrays at the top of each file, so
copy changes never require touching JSX/markup.

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

To test the lead-capture API directly:

```bash
curl -X POST http://localhost:3000/api/lead \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@company.com","company":"Acme Corp","teamSize":"51-200","message":"Interested in Gen-AI training"}'
```

### Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). No environment variables are
   required for this project.
4. Deploy — Vercel will build and give you a live URL.

## Approach

1. **Studied the reference site** (enterprise.accredian.com) to identify the
   recurring section pattern of enterprise SaaS/edtech landing pages: hero →
   trust stats → program/specialization grid → "how it works" process → value
   proposition/analytics → testimonials → lead-capture CTA → footer.
2. **Planned reusable components first**, each owning its own content array,
   so the page (`page.js`) is just composition — no business logic lives there.
3. **Built mobile-first with Tailwind**, using a shared `.section` / `.container-xl`
   utility pattern so spacing stays consistent across sections, then layered in
   `md:` breakpoints for desktop (multi-column grids, side-by-side hero/CTA).
4. **Added the bonus lead-capture form** as a controlled client component
   (`"use client"`) that posts JSON to a Next.js Route Handler
   (`app/api/lead/route.js`). The route validates required fields and email
   format server-side before "storing" the lead (in-memory array for this
   demo — swappable for a real database or CRM webhook).
5. **Kept styling original**, not pixel-matched — layout rhythm and section
   order are inspired by the reference, but colors, copy, and visual details
   are my own so this isn't a template trace.

## AI Usage Explanation

I used **Claude** during development, specifically for:

- **Scaffolding boilerplate faster:** generating the initial Tailwind config,
  PostCSS config, and the repetitive JSX structure for card-style components
  (`StatCard`, `SpecializationCard`, `TestimonialCard`) so I could focus on
  content structure and responsiveness rather than retyping markup.
- **Drafting the API route handler**, including input validation logic
  (required-field checks, email regex) for `/api/lead`.
- **Writing this README** structure (setup steps, section descriptions).

What I modified/reviewed manually:

- Verified the section order and content actually matches what's on the
  reference site (stats, specializations, process steps, testimonials) rather
  than accepting generic placeholder copy.
- Adjusted spacing, breakpoints, and the mobile nav (hamburger open/close
  state) by hand-testing at multiple viewport widths.
- Simplified the color palette to a single `brand` scale in `tailwind.config.js`
  instead of scattering one-off hex values through components.
- Decided the API route should validate on the server (not just trust client
  validation) and return proper HTTP status codes (`400`/`201`) — a detail
  AI-generated first drafts of the route didn't include.
- Removed AI-suggested dependencies I didn't need (e.g. a form library) to
  keep the bundle minimal — this project only needs `react`/`next`.

## Improvements With More Time

- Wire the API route to a real database (Postgres via Prisma, or Supabase)
  instead of an in-memory array, so leads persist across deploys/restarts.
- Add form-level toast notifications and inline field validation errors
  (currently only a top-level error message).
- Add scroll-triggered entrance animations (Framer Motion) for each section.
- Add a partner-logos marquee and a proper program-detail sub-page per
  specialization (`/programs/[slug]`).
- Add automated tests (Jest + React Testing Library for components, Playwright
  for an end-to-end check of the lead form submission).
- Improve accessibility: audit color contrast, add skip-to-content link, and
  confirm full keyboard navigability of the mobile menu.
- Add basic rate-limiting / spam protection (e.g. honeypot field or simple
  reCAPTCHA) on the lead form before connecting it to a real CRM.

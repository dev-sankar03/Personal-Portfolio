# Sankaranarayanan TN — portfolio

A premium, minimal portfolio for a full-stack engineer: Apple-inspired layout,
two complete themes, four case studies, lazy video walkthroughs, and a grounded
AI assistant that runs server-side.

Built with Next.js 16 (App Router), TypeScript strict mode, Tailwind CSS 4,
Motion, next-themes and lucide-react.

## Run it

```bash
npm install
cp .env.example .env.local   # optional — the site works without any keys
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server on http://localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint, including the React compiler rules |
| `npm run typecheck` | Regenerate route types, then `tsc --noEmit` |

## Environment variables

| Name | Required | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | No | Enables the AI assistant. Without it the endpoint answers from the keyword matcher in `src/lib/fallback-answer.ts`. |
| `ANTHROPIC_MODEL` | No | Overrides the model. Defaults to `claude-opus-5-5`. |
| `NEXT_PUBLIC_SITE_URL` | In production | Canonical URLs, Open Graph and the sitemap. |

Put them in `.env.local` (git-ignored) and in the Vercel project settings.

## Where the content lives

All copy is in `src/data` — nothing is typed into JSX.

| File | Contents |
|---|---|
| `src/data/profile.ts` | Name, title, contact details, résumé path, hero and about copy |
| `src/data/experience.ts` | Timeline and awards |
| `src/data/skills.ts` | Capabilities, each marked `production` or `personal` |
| `src/data/projects.ts` | Case studies: problem, architecture, challenges, outcomes, video |

Two rules the site depends on:

- **Honesty markers.** Every skill carries `context: "production" | "personal"`.
  The capabilities section and the assistant both use it, so the page never
  implies personal projects were professional work.
- **Optional sections.** A project only needs `slug`, `title`, `summary`,
  `category`, `kind`, `stack`, `year` and `visual`. Every other block renders
  only when the data is there, so a new project can start small.

## Things to fill in

- `profile.photoUrl` — points at `/sankar-portrait.png`, a background-removed
  portrait standing in front of the hero's colour block. `/sankar.jpg` is the same shot with
  its original background, kept as a fallback. Set `photoUrl` to `null` and the
  hero falls back to a monogram.
- `profile.resumeUrl` — currently `null`, so the hero shows a disabled
  "Résumé coming soon" button. Set it to `/resume.pdf` once the file is in
  `public/`.
- Project videos — see `public/videos/README.md`.
- `github` and `liveUrl` on the rider portal and this repo, once public.
- Screenshots for the rider portal, with rider data removed.

## The AI assistant

`POST /api/assistant` validates the request (at most 10 messages, 500
characters each), rate-limits per IP, builds a system prompt from `src/data`,
and streams the answer back as plain text. The API key never reaches the
browser. With no key configured — or if the upstream call fails mid-stream —
the keyword matcher answers instead and the UI labels it
"Quick answers (AI not configured)".

The rate limiter is an in-memory fixed window: it resets on cold starts and is
per serverless instance. That is deliberate for a portfolio; swap in a shared
store (Upstash Redis) if it ever needs a real guarantee.

## Deploying

1. Push to GitHub and import the repo in Vercel.
2. Add the environment variables above.
3. Point the domain at it, set `NEXT_PUBLIC_SITE_URL` to the final URL and
   redeploy.
4. Submit `/sitemap.xml` in Google Search Console.

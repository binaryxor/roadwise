# LearnFlow

Deployable learning platform with structured roadmaps, gamification, project-based unlocking, and community feedback.

## Tech Stack
- Next.js (App Router), React, TypeScript
- Tailwind CSS
- NextAuth (Email, GitHub)
- Prisma ORM (Postgres / Supabase)
- Supabase Storage (for project uploads)
- Jest + Testing Library + Playwright

## Getting Started (Local)
1. Install deps:
```bash
pnpm i
```
2. Copy env and edit:
```bash
cp .env.example .env
```
3. Provision a Postgres DB (Supabase recommended) and set `DATABASE_URL`.
4. Run Prisma migrations and seed:
```bash
pnpm prisma:generate
pnpm prisma:migrate
pnpm db:seed
```
5. Start dev server:
```bash
pnpm dev
```

## Seeded Accounts
- admin@example.com
- mentor1@example.com
- mentor2@example.com
- learner1@example.com
- learner2@example.com

Use Email sign-in; in dev, magic links are logged to console.

## Key Routes
- `/` Landing
- `/create-roadmap` Generate and save a roadmap (mock AI)
- `/dashboard` User dashboard with XP/badges
- `/roadmaps/[id]` Roadmap viewer
- `/modules/[moduleId]` Module page
- `/leaderboard` XP leaderboard
- `/admin` Mentor/Admin dashboard (API exists; UI minimal)

## Tests
- Run unit tests: `pnpm test`
- Run e2e: `pnpm e2e`

## Deployment
See `DEPLOY.md` for Vercel + Supabase checklist.

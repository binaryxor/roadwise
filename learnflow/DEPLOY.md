## LearnFlow Deployment Checklist (Vercel + Supabase)

- Create a new Supabase project (free plan is fine to start)
  - Copy `Project URL` and `anon` and `service_role` keys
  - Create a bucket `projects` (public)
- In Vercel:
  - Create a new project from this repo
  - Set Environment Variables:
    - `DATABASE_URL`
    - `NEXTAUTH_URL`
    - `NEXTAUTH_SECRET`
    - `EMAIL_SERVER` (optional) and `EMAIL_FROM`
    - `SUPABASE_URL`
    - `SUPABASE_ANON_KEY`
    - `SUPABASE_SERVICE_ROLE_KEY`
    - `AI_API_KEY` (optional)
- Add a Vercel Postgres or Supabase connection string to `DATABASE_URL`
- Set build command `pnpm build` and install `pnpm i`
- Run Prisma migration on deploy: Vercel runs `prisma generate` during build; also add a one-time migration step or use a GitHub Action workflow to apply migrations.
- After deploy, run `pnpm prisma:deploy` and `pnpm db:seed` once (locally pointing to prod DB) if needed.

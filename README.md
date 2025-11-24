# LifeOS Ultimate — Upgraded

This project includes OpenAI integration (server-side) and Supabase persistence endpoints (server-side) plus polished animations.

## Quick start
1. Copy `.env.example` to `.env.local` and set env vars.
2. npm install
3. npm run dev
4. Open http://localhost:3000

## Environment variables (.env.local)
```
# OpenAI
OPENAI_API_KEY=sk-...

# Supabase (for client auth)
NEXT_PUBLIC_SUPABASE_URL=https://yourproject.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=anon-key

# Supabase server service key for /api/saveGoal
SUPABASE_SERVICE_KEY=service-role-key
```

## Push to GitHub (one-command)
After extracting, run:
```bash
./push_to_github.sh https://github.com/<your-username>/<repo>.git
```
This script initializes git, commits, sets main branch, and pushes (you will be prompted for credentials or need to have git auth configured).

## Notes
- The OpenAI endpoint uses model `gpt-4o-mini` — change as needed.
- Supabase server endpoint uses `SUPABASE_SERVICE_KEY` to insert into `goals` table. Create the table in Supabase:
  ```
  create table goals (
    id bigint generated always as identity primary key,
    user_id text,
    title text,
    notes text,
    created_at timestamptz default now()
  );
  ```

# Friends DSA Tracker

An independent multi-member version of the DSA Study Tracker. This project uses its own Supabase backend and GitHub Pages deployment; it does not use or modify the original tracker.

## Features
- Individual email/password accounts and unique display names
- Community-wide study history and per-member statistics
- Each member can create, edit and delete only their own entries
- Weekly/all-time hours, days logged, current streak and daily comparison charts
- SigmaX 17-week roadmap, custom topics, notes and study slots M1–M3, E1–E4, C1 and C2
- Overlap validation, real-time updates and a 30-day PDF report
- Direct messages to any registered member, unread indicators and code snippets

## Setup
1. Create a **new Supabase project** at https://supabase.com/dashboard. Do not use the original tracker's Supabase project.
2. In the new project's SQL Editor, run the complete `supabase-setup.sql`.
3. In Supabase Authentication → Providers → Email, enable email/password. Email confirmation can remain enabled; users must confirm before sign-in.
4. In this GitHub repository, open Settings → Secrets and variables → Actions and add:
   - `SUPABASE_URL`: the new Supabase Project URL
   - `SUPABASE_PUBLISHABLE_KEY`: the new project's publishable key or legacy anon key
5. Open Settings → Pages and set the source to **GitHub Actions**.
6. The included workflow deploys on pushes to main. Site URL: https://xyzsam124-cmd.github.io/Friends-DSA-tracker/

Never put a service-role/secret key in frontend code or repository secrets used by the build.

## Local development
Copy `.env.example` to `.env`, fill in the new project's URL and public key, then run `npm install` and `npm run dev`.

## Access controls
Authenticated members can view all profiles and study logs. Row Level Security restricts log creation, editing and deletion to the owning account. Messages are visible only to their sender and recipient; only recipients can mark incoming messages as read.

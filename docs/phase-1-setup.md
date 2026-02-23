# Phase 1 Setup (Supabase + Google OAuth)

## 1) Create Supabase project
- Create a new project in Supabase.
- Save the **Project URL** and **Anon Key**.

## 2) Configure Auth (Google OAuth)
- Enable Google as a provider in Supabase Auth.
- Add your Google Client ID + Secret.
- Add redirect URLs for local and production:
  - `http://localhost:3000/auth/callback`
  - `https://your-domain.com/auth/callback`

## 3) Create the database schema
- Open Supabase SQL editor.
- Run the SQL in `supabase/schema.sql`.

## 4) Add environment variables
Create `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## 5) Run the app
```bash
npm run dev
```

Then visit `http://localhost:3000/login` and sign in with Google.

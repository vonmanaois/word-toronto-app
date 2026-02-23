# Word Toronto

![Word Toronto](https://img.shields.io/badge/Word%20Toronto-Church%20App-c65c2b?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![Supabase](https://img.shields.io/badge/Supabase-Postgres-3ecf8e?style=for-the-badge&logo=supabase)
![PWA](https://img.shields.io/badge/PWA-Ready-1f2937?style=for-the-badge&logo=pwa)

**Word Toronto** is a mobile-first church app for devotional plans, events, resources, and podcasts. It is designed for clear daily rhythms, simple plan tracking, and a calm, modern experience on mobile or desktop.

## Features
- Devotional plans with daily items (devotional + scripture + prayer)
- Manual day completion with progress tracking
- Events and calendar overview
- Resource library for PDFs and assignments
- Podcast and media embeds (Spotify/YouTube)
- Admin publishing tools
- PWA-ready for Add to Home Screen

## Technology Used
- **Next.js (App Router)** for the web app and server routes
- **React + TypeScript** for UI and type safety
- **Tailwind CSS** for styling
- **Supabase** for auth, database, and storage
- **YouVersion Platform API** for Bible passages
- **Firebase Cloud Messaging** for push notifications (PWA)

## Requirements
- Node.js LTS
- NPM (bundled with Node)
- Supabase account and project
- Google OAuth credentials (Supabase Auth)
- YouVersion API App Key
- Firebase project (for push notifications)

## Getting Started
1. Install dependencies
```bash
npm install
```

2. Run the dev server
```bash
npm run dev
```

3. Open the app
```text
http://localhost:3000
```

## Environment Variables
Create a `.env.local` file and add your keys:
```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
YOUVERSION_APP_KEY=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

## Scripts
```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Future Goals
- Full admin dashboard for plans, events, and media
- Push notifications per-user timezone
- Offline devotional reading
- Advanced analytics for plan completion
- Cloudinary image pipeline
- Multi-language support

---

Built with care for the Word Toronto community.

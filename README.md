# LabLink

LabLink is a web application for browsing laboratory services, managing a cart, and placing bookings and maintenance orders.

## Features

- Browse laboratory services by category.
- Register and sign in with Supabase Authentication.
- Add services to a personal cart and check out.
- View order receipts.

## Technology

- React and TypeScript
- Vite
- Tailwind CSS
- Supabase

## Run locally

Requirements: Node.js 22 or later and npm.

1. Install dependencies with `npm ci`.
2. Create a `.env` file in the project root with the Supabase project URL and anonymous key:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

3. Start the development server with `npm run dev`.

The Supabase anonymous key is intended for client-side use. Do not use a Supabase `service_role` key in this application.

## Checks

- `npm run lint`
- `npm run typecheck`
- `npm run build`

## Deployment

The `Deploy to GitHub Pages` workflow publishes the site from the `main` branch. Add these repository Actions secrets before deployment:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

After the workflow succeeds, the site is available at:

https://mennnaxx.github.io/LabLink_Website/
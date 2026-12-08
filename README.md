# LabLink

LabLink is a web application for browsing laboratory services, managing a cart, and placing bookings and maintenance orders.

## Project Overview

LabLink is a web application for managing college laboratory services. Users can discover services, create an account, place items in a cart, and complete an order with a final bill and receipt.

The application provides these core functions:

1. **User Login:** Existing users can securely sign in through Supabase Authentication.
2. **User Registration:** New users can create an account to access personalized cart and order features.
3. **Home Page Viewing:** The homepage introduces LabLink and highlights laboratory bookings, maintenance, training, and calibration services.
4. **Add to Cart:** Users can browse services by category and add selected services to their cart.
5. **Billing and Receipt Generation:** At checkout, the application calculates the order total, saves the order, and provides a receipt for the completed purchase.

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
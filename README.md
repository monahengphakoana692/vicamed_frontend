# Vica-Med Frontend

React + TypeScript + Vite frontend for Vica-Med. Replaces the WeWeb frontend.

## Architecture

- **React (this app)** — UI only. Talks to Supabase Auth (login) and to the Spring Boot API (data).
- **Supabase Auth** — identity provider. Issues JWTs for logged-in users.
- **Spring Boot API** — validates every request's JWT (signature, issuer, expiry) and enforces authorization.
- **Supabase PostgreSQL** — database. Accessed ONLY by the backend, never directly from the browser.

```
React (5173) ── Supabase Auth (login, get JWT)
     │
     └── Bearer <JWT> ──► Spring Boot (8080) ──► Supabase PostgreSQL
```

## Setup

1. Copy `.env.example` to `.env` and fill in the Supabase anon key:

```bash
copy .env.example .env
```

`VITE_SUPABASE_ANON_KEY` is the **anon (public)** key — never use the `service_role` key or database password here. Anything with a `VITE_` prefix is exposed to the browser.

2. Install dependencies:

```bash
npm install
```

## Run

```bash
npm run dev        # dev server on http://localhost:5173
npm run typecheck  # TypeScript check (tsc --noEmit)
npm run build      # typecheck + production build to dist/
npm run preview    # preview the production build
```

## Test flow

1. Start the backend (see `vicamed-backend` README; default port 8080).
2. Create/login a user in your Supabase project (Auth > Users).
3. Start the frontend and open http://localhost:5173.
4. Sign in → the app stores the session, then calls the backend with `Authorization: Bearer <access_token>`.
5. Verify:
   - http://localhost:8080/api/health is public and returns `{"status":"UP","service":"vicamed-backend"}`.
   - `/api/auth/me` and `/api/patients` return **401** without a valid token and the user's data with one.
   - CORS only allows the origin configured in `CORS_ALLOWED_ORIGINS` on the backend (default `http://localhost:5173`).

## Project structure

```
src/
  api/client.ts          # fetch wrapper: attaches Bearer token, normalizes errors
  auth/supabase.ts       # Supabase client (anon key only)
  auth/authService.ts    # sign in / out, session, token helpers
  auth/AuthProvider.tsx  # auth state context + onAuthStateChange
  hooks/useAuth.ts       # useAuth() hook
  components/ProtectedRoute.tsx
  layouts/AppLayout.tsx
  pages/                 # Login, Dashboard, Patients, NotFound (placeholders)
  routes/index.tsx
  services/apiService.ts # typed calls to the Spring Boot API
  types/api.ts
  utils/errors.ts
```
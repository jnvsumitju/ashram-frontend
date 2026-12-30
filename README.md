# Ashram — public site

The visitor-facing ashram website: banners, sadgurus, books (with an in-browser reader),
events and registration, gallery, videos, CMS pages, contact and newsletter. English and
Hindi, with Hindi as the default.

Vite, React 18, TypeScript, Tailwind, React Router and TanStack Query.

## Run it

The API must be running first — see the `ashram-backend` repository.

```bash
cp .env.example .env
npm install
npm run dev
```

The site is then on `http://localhost:5173`.

`.env` holds one variable, `VITE_API_BASE_URL`, pointing at the backend. The default
suits a local backend on port 8080. The backend's `CORS_ALLOWED_ORIGINS` must include
whatever origin this app is served from, and its `PUBLIC_BASE_URL` should point back
here so `sitemap.xml` and `robots.txt` list the right URLs.

## Build

```bash
npm run build     # tsc -b && vite build, output in dist/
npm run preview   # serve the built output
```

Deployment is static. `vercel.json` rewrites every path to `index.html` so client-side
routes survive a refresh.

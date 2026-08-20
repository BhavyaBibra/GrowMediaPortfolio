# Grow Media — Website

A modern, animated marketing site for Grow Media (Branding · Digi Media · Strategies), built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

No backend, database, or third-party service is required — this is a fully static/serverless site that deploys with just **GitHub + Vercel**.

## What's inside

- Hero, About, Services, Results, Clients (logo wall + full roster), and Contact sections
- Fluid, spring-based scroll animations, a morphing nav pill, animated gradient blobs, and slot-machine style rolling number counters for the stats
- Fully responsive, mobile menu included
- Respects `prefers-reduced-motion`

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy (GitHub + Vercel only)

1. Push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import that GitHub repo.
3. Leave all settings on their defaults (Vercel auto-detects Next.js) and click **Deploy**.

That's it — no environment variables, no separate backend/API service, and nothing else to configure. Every future push to `main` will auto-deploy.

## Editing content

All copy, stats, client list, and contact info live in `src/lib/data.ts` — edit that file to update text without touching component code. Client logos live in `public/logos/`.

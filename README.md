# Top 10

A search-friendly editorial website publishing original, curated Top 10 lists across games, movies, dramas, web series, anime, and extensible categories.

## Project status

Milestone 1 — project foundation and configuration. Development is taking place on the `develop` branch. The `main` branch is kept separate for review.

## Stack

- Next.js App Router and TypeScript
- Tailwind CSS
- Firebase Authentication and Cloud Firestore
- Vercel for preview and production hosting

## Local setup

1. Install Node.js 20.9 or later.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env.local` and add Firebase web app configuration when available.
4. Start the development server with `npm run dev`.

## Quality checks

- `npm run typecheck`
- `npm run lint`
- `npm run build`

## Publishing policy

AI-assisted research and writing remain drafts until manually reviewed and approved by the site administrator. Nothing is published automatically.

## Deployment policy

Use Vercel preview deployments for review. Production deployment requires explicit owner approval.
# DoseGuard Landing Page

A standalone, responsive Next.js App Router landing page for DoseGuard, built with TypeScript and Tailwind CSS.

## Run locally

Install dependencies with `npm install`, then start the development server with `npm run dev`. Open [http://localhost:3000](http://localhost:3000).

## Configure the app destination

Update the `APP_URL` constant near the top of `app/page.tsx` with the deployed URL for the main DoseGuard application. All landing-page launch buttons use this value.

## Validate and build

- `npm run lint` — run ESLint.
- `npm run build` — create a production build.
- `npm start` — serve the production build locally.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS 4
- Inter via `next/font`
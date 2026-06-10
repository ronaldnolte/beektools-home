# beektools.com — BeekTools Portal

Standalone landing portal for **beektools.com**. A minimal Next.js 14 static site
with a single page (`BeekToolsPortal`) that introduces BeekTools and links out to:

- **Join Android Beta** → `https://beekeeper.beektools.com/beta`
- **Launch Beekeeper Web App** → `https://beekeeper.beektools.com`
- **Launch Forecast Web App** → `https://forecast.beektools.com`

Extracted (2026) from the legacy `TBH-Beekeeping` monorepo (`apps/web/app/page.tsx`)
into a clean, dependency-light standalone — dropping the legacy app's auth, PWA,
service-worker, and WebView code. Only the portal remains.

## Stack
Next.js 14.2.23 · React 18 · Tailwind CSS v3 · lucide-react. Google Analytics
(`G-9JW6ZWQSE3`) via `@next/third-parties`; override with
`NEXT_PUBLIC_GOOGLE_ANALYTICS_ID`.

## Develop
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static)
```

## Deploy
Deploys as a static Next.js app on Vercel (project: beektools.com).

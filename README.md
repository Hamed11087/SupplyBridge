# SupplyBridge

Frontend-only procurement management SaaS demo for real estate and construction teams. Built with React, TypeScript, Vite, Tailwind CSS, Lucide, and Recharts. All companies and transactions are fictional; data is stored in browser LocalStorage and there is no backend or external integration.

## Run

Requires Node.js 20.19+ or 22.13+.

```bash
npm ci
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Vercel

Import this folder as a Vercel project. Use the Vite defaults (`npm run build`, output `dist`). `vercel.json` provides SPA rewrites. No environment variables are required.

Use the in-app demo reset to restore seeded data. Procurement actions are local demonstrations only.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

**What this app does:** see **[PROJECT-SUMMARY.md](./PROJECT-SUMMARY.md)** (features + improvement ideas).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

1. **Root directory** — If the Git repo is a **monorepo** (e.g. parent folder with `nova-sweets/` inside), set **Project → Settings → General → Root Directory** to the folder that contains **`package.json`** and **`next.config.ts`**. If this is wrong, Vercel shows **“No framework detected”** and routes like `/admin` may **404**. If the repo is *only* this app, leave Root Directory **empty**.
2. **Framework** — **Next.js** (set manually if auto-detect fails after fixing the root).
3. **Build** — `npm run build` (default). **Install** — `npm install` or `npm ci`.

Details and env vars: **[PROJECT-SUMMARY.md](./PROJECT-SUMMARY.md)**. Official: [Next.js on Vercel](https://nextjs.org/docs/app/building-your-application/deploying).

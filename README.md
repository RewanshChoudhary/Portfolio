# Rewansh Choudhary — Portfolio

Personal portfolio built with [Next.js](https://nextjs.org), ready to deploy on [Vercel](https://vercel.com).

## Local setup

```bash
npm install
cp .env.example .env.local
# edit .env.local — add your Google Drive resume URL (and optional site URL)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Do **not** commit `.env` / `.env.local`. Use Google Drive (or other public) links instead of static files in `public/`.

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_RESUME_URL` | Recommended | Public Google Drive link to your resume |
| `NEXT_PUBLIC_SITE_URL` | Recommended on Vercel | Canonical site URL (e.g. `https://your-domain.vercel.app`) |

If `NEXT_PUBLIC_SITE_URL` is unset on Vercel, the app falls back to Vercel’s production/deployment URL automatically.  
If `NEXT_PUBLIC_RESUME_URL` is empty, the Download Resume button is hidden.

Restart `npm run dev` after changing local env values.  
`NEXT_PUBLIC_*` vars are baked in at **build** time — change them on Vercel, then redeploy.

## Deploy on Vercel

### 1. Push this repo to GitHub

```bash
git add .
git commit -m "Ready portfolio for Vercel deployment"
# create a GitHub repo, then:
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

### 2. Import the project on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import the GitHub repository
3. Framework Preset: **Next.js** (auto-detected)
4. Root Directory: `.` (default)
5. Build Command: `npm run build` (default)
6. Output: leave default

### 3. Add environment variables **before** the first production deploy

In the import wizard (or **Project → Settings → Environment Variables**), add:

| Name | Value | Environments |
| --- | --- | --- |
| `NEXT_PUBLIC_RESUME_URL` | your Google Drive resume link | Production, Preview, Development |
| `NEXT_PUBLIC_SITE_URL` | `https://your-project.vercel.app` (or custom domain) | Production, Preview, Development |

Then click **Deploy**.

### 4. After a custom domain

Update `NEXT_PUBLIC_SITE_URL` to your custom domain and **Redeploy** so metadata, sitemap, and robots pick up the new URL.

### CLI alternative

```bash
npx vercel login
npx vercel link
npx vercel env add NEXT_PUBLIC_RESUME_URL
npx vercel env add NEXT_PUBLIC_SITE_URL
npx vercel --prod
```

## Scripts

```bash
npm run dev    # development server
npm run build  # production build (same as Vercel)
npm run start  # serve production build locally
npm run lint   # ESLint
```

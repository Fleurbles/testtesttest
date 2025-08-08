# Fleur Bell-Hendriks — Portfolio (Next.js)

A cinematic, fashion-forward portfolio with three categories (Commercials, Wildlife, Documentaries), mixing films and stills with smooth animations.

## Tech
- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion
- lucide-react

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel
1. Create a free account at vercel.com
2. Click "New Project" → Import this repo (from GitHub) or use the Vercel CLI.
3. Use defaults; no env vars needed.
4. After build completes, you'll get a live URL like https://your-site.vercel.app

## Swap placeholders
- Edit `app/page.tsx` → `MOCK_ITEMS` to add your films/stills.
- For real videos, replace the `Placeholder` inside the Lightbox with your Vimeo/YouTube embeds.
- Accent colors are in the `ACCENTS` object.

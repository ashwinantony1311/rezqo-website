# Resqo Website

Official marketing and information website for **Resqo** — an ambulance booking and emergency assistance technology platform for India.

Tagline: *Always Ready to ResQ.*

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Static content (no backend, auth, or payments on this site)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Deploy with default Next.js settings (no env vars required).
4. Update `siteConfig.url` in `src/content/site.ts` to your production domain.

## Easy content edits

| What | Where |
|------|--------|
| Brand, tagline, support email, store links | `src/content/site.ts` |
| Privacy Policy | `src/content/privacy.ts` |
| Terms & Conditions | `src/content/terms.ts` |
| Cancellation & Refund Policy | `src/content/cancellation.ts` |

Replace App Store / Google Play placeholders in `storeLinks` when listings go live.

## Routes

- `/` — Homepage
- `/privacy` — Privacy Policy
- `/terms` — Terms & Conditions
- `/cancellation-refund` — Cancellation & Refund Policy
- `/contact` — Contact

## Support

Email: [resqo.support@gmail.com](mailto:resqo.support@gmail.com)

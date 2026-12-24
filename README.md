# Potera Reinigungsdienste

Website of Potera Reinigungsdienste, Kulmbach: https://www.poterareinigung.de

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS. Deployed on Vercel.

## Development

```bash
npm install
cp .env.example .env.local   # fill in the SMTP account for the contact form
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server at http://localhost:3000 |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run images` | Rebuilds `public/images/*.jpg`, the social preview and the favicons |

## Where things live

| Path | Content |
|---|---|
| `lib/site.ts` | Company facts: phone numbers, address, office hours, services, navigation. Change them here, not in components. |
| `lib/contact.ts` | Contact form validation, HTML escaping and the rate limiter |
| `app/api/contact/route.ts` | Contact endpoint, sends mail via SMTP |
| `components/` | Header, footer, page sections, contact form, icons |
| `assets/photos/` | Photo originals; `npm run images` writes the web versions |
| `next.config.mjs` | Security headers and Content-Security-Policy |

## Contact form

The endpoint validates and length-limits every field, escapes the values in the HTML mail, ignores
submissions that fill the hidden honeypot field and allows five requests per hour per IP address.
The rate limit is kept in memory per server instance, so it slows abuse down but is not a global quota.

Without `SMTP_HOST`, `SMTP_USER` and `SMTP_PASS` the endpoint answers 503 and logs the reason.

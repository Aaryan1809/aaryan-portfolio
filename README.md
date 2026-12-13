# Aaryan Builds: web design portfolio

My portfolio for premium, cinematic business websites. **Live: [aaryanbuilds.vercel.app](https://aaryanbuilds.vercel.app)**

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for page and scroll animations, **Lenis** for smooth scrolling
- A custom cursor, a cinematic intro reveal and marquee sections

## Pages

| Route | What it shows |
|---|---|
| `/` | Hero, selected work, philosophy, services, social proof, call to action |
| `/work/[slug]` | Case-study page per project |
| `/services` | What I offer, from UI/UX design to performance optimisation |
| `/about` | Who I am and how I work |
| `/contact` | Enquiry form (name, company, project type, budget, message) |

## Contact form

`app/api/contact/route.ts` sends enquiries by email. It uses **Web3Forms** when
`WEB3FORMS_ACCESS_KEY` is set and falls back to **Resend** (`RESEND_API_KEY`). Keys live only in
environment variables, never in the repo.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: add WEB3FORMS_ACCESS_KEY or RESEND_API_KEY
npm run dev                  # http://localhost:3000
```

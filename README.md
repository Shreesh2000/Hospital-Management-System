# Swasthya Clinic — Demo Website

A polished, fully static demo website for a fictional multi-specialty family clinic in Pune, India. Built as a portfolio piece by **Suveva Labs**.

## Tech Stack

- **Next.js 13.5** (App Router) + TypeScript
- **Tailwind CSS 3** with custom teal brand palette
- **lucide-react** for icons
- No backend or database — fully static, deploy-ready for Vercel

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, services overview, trust signals, testimonials |
| `/doctors` | Doctor profiles with expandable bios and availability |
| `/services` | Services by category + health check-up packages |
| `/timings` | Clinic hours, per-doctor schedule, map, and directions |
| `/book` | Appointment booking form with WhatsApp fallback |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

## Deploy to Vercel

Import the repository in the [Vercel dashboard](https://vercel.com/new). No environment variables required — the site is fully static.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (Header + Footer)
│   ├── page.tsx            # Home page
│   ├── doctors/page.tsx    # Doctors listing
│   ├── services/page.tsx   # Services & health packages
│   ├── timings/page.tsx    # Clinic hours & location
│   └── book/page.tsx       # Appointment booking form
├── components/
│   ├── Header.tsx          # Sticky nav with mobile hamburger
│   ├── Footer.tsx          # Footer with address & links
│   ├── FadeIn.tsx          # IntersectionObserver scroll reveal
│   ├── DoctorCard.tsx      # Expandable doctor profile card
│   ├── ServiceCard.tsx     # Service + fee display card
│   └── SectionHeading.tsx  # Reusable section title
└── lib/
    └── data.ts             # All clinic content (single source of truth)
```

---

*Demo content only. All phone numbers, emails, and addresses are fictional placeholders.*

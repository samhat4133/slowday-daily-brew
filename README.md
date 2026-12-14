# SLOWDAY — Daily Brew

**Topic 5 — Interactive Coffee Shop Menu (Daily Brew)**  
Course: Introduction to Web Design  
Manash Kozybayev North Kazakhstan University · International Campus  
**Student:** Қуанбай Самғат  
**Group:** ИСУ-25-2-2  
**Instructor:** Semenyuk Vladislav

## Live production links

- **GitHub repository:** https://github.com/samhat4133/slowday-daily-brew
- **Live website (Vercel):** https://slowday-daily-brew.vercel.app

## About

SLOWDAY — Daily Brew is an original, warm editorial-style **educational frontend demonstration** of an interactive coffee shop menu. It does not represent a real business in Petropavlovsk and does not process real orders, payments, table reservations, or server-side personal data. All fourteen menu items, KZT prices, opening hours, special offers, and sample testimonials are explicitly fictional educational demonstration material.

## Features

- Fourteen strictly typed menu items across **Coffee**, **Iced**, **Tea**, and **Bakery** (`data/menu.ts`).
- Live multi-field search (title, tagline, description, category, ingredients) with clear button and five category filter pills (`All treats`, `Coffee`, `Iced`, `Tea`, `Bakery`) using `aria-pressed` and live result counts.
- Accessible native `<dialog closedby="any">` product ingredients/details modal (`ProductDialog.tsx`) with pointer-boundary light-dismiss fallback, caffeine notes, `Escape` dismissal, and focus restoration.
- Slide-over demonstration basket (`BasketDrawer.tsx`) with add from card/modal, `+`/`-` quantity controls (28×28 px touch targets), automatic item removal at zero, KZT subtotal, Clear button, empty state, and sanitized `localStorage` persistence (`slowday-demo-basket-v1`).
- Client-only reservation preview form (`ReservationForm.tsx`) using native HTML5 validation, synchronized `aria-invalid` / `aria-describedby` announcements, and explicit **Demo only — no booking made** confirmation.
- Transparently labeled fictional **Special Offers** (`SpecialOffers.tsx`) and sample **Testimonials** (`Testimonials.tsx`) sections.
- Self-contained CSS-illustrated overhead latte art, cups, iced glasses, and pastries (`DrinkIllustration.tsx`) with zero external stock image dependencies.
- WCAG 2.2 AA contrast tokens, dark-surface high-contrast `:focus-visible` outlines, skip-to-content link, `@media (prefers-reduced-motion: reduce)`, `@media (forced-colors: active)`, and responsive layouts verified across `360 px`, `390 px`, `768 px`, `1280 px`, and `1440 px`.

## Stack

- **Framework:** Next.js 15.5 App Router (verified build on Next.js `15.5.29`)
- **Language:** TypeScript `5.7` (`strict: true`)
- **UI Library:** React `19.1`, `lucide-react` `0.468`
- **Styling:** Tailwind CSS `3.4` + CSS custom properties, Flexbox, and CSS Grid (`app/globals.css`)
- **Runtime:** Node.js v22 LTS (verified on `v22.24.0` / npm `10.9.9`)

## Run locally

1. Install Node.js LTS (22+ recommended).
2. Open the repository root (containing `package.json`) in Terminal and run:

```bash
npm install
npm run typecheck
npm run build
npm run start
```

3. Open `http://localhost:3000` (or use `npm run dev` for development).

## Verification summary

- `npm run typecheck` (`tsc --noEmit`): 0 errors (fixed baseline `TS2740` ref error in `CoffeeApp.tsx`).
- `npm run build` (`next build`): static prerendering succeeded (`/`, `/_not-found`, `/icon.svg`, First Load JS `114 kB`, compiled CSS `37,784` bytes with confirmed Tailwind utilities and accessibility media queries).
- Real-browser QA passed across all 9 interactive scenarios and all 5 responsive viewports (`360×800`, `390×844`, `768×1024`, `1280×900`, `1440×900`) with `0 px` horizontal overflow and `0` console/network errors.

## License

Prepared as an original educational student project by Қуанбай Самғат (ИСУ-25-2-2). All menu data, offers, testimonials, and venue details are fictional demonstration material.

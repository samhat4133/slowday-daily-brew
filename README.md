# SLOWDAY — Daily Brew

**Topic 5 — Interactive Coffee Shop Menu (Daily Brew)**  
Course: Introduction to Web Design  
Manash Kozybayev North Kazakhstan University · International Campus  
**Student:** Қуанбай Самғат  
**Group:** ИСУ-25-2-2  
**Instructor:** Semenyuk Vladislav

## About

SLOWDAY is an original, warm editorial-style **educational frontend demonstration** of an interactive coffee shop site. It does not represent an actual café in Petropavlovsk and does not process real orders, payments, table reservations, or personal data on a server. All products, prices, hours and testimonials are invented for this assignment.

## Features

- Fourteen strictly typed menu items (Coffee, Iced, Tea, Bakery).
- Live text search and five category controls (including All).
- Detailed ingredient and description dialog for every item.
- Clearly identified fictional Special Offers and sample Testimonials sections.
- Working demonstration basket with quantities, subtotal, removal and clearing.
- Browser-local basket persistence via `localStorage` with runtime sanitization.
- Accessible client-side demonstration reservation form (native validation; no transmission).
- Semantic HTML, responsive design for 360 px, 768 px and 1280 px widths.
- Custom CSS-illustrated menu items without broken external image URLs.
- Tailwind CSS utilities for spacing, layout and interactive focus/hover states.
- Native `<dialog>` components, descriptive labels and keyboard access.

## Stack

Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 3, Lucide React, CSS variables, Flexbox and CSS Grid.

## Installation

1. Install Node.js LTS (22+ recommended).
2. Open the **`SLOWDAY_DailyBrew_Project`** folder in Terminal.
3. Run:

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

4. Open http://localhost:3000.

On Windows, `01_INSTALL_AND_BUILD_WINDOWS.cmd` and `02_START_SITE_WINDOWS.cmd` are optional helpers.

> **Verification status before GitHub/Vercel deployment:** TypeScript/TSX source syntax was parsed successfully, but the full npm dependency installation, `tsc --noEmit`, Next.js production build and real browser QA have **not** yet been verified here. They must be completed by the publishing agent.

## Project layout

```text
app/           Layout, page entry, icons and global styles
components/    CoffeeApp, menu cards, filters, product details, basket, reservation
data/menu.ts    Strictly typed menu array with 14 objects
public/        SVG favicon
```

## Production links — replace after publication

GitHub: `[ADD_PUBLIC_REPOSITORY_URL_AFTER_VERIFICATION]`  
Vercel: `[ADD_PUBLIC_VERCEL_URL_AFTER_VERIFICATION]`

Do **not** replace placeholders with guessed addresses. Publish only after passing `npm run typecheck` and `npm run build`. A successful Vercel deployment must have `Ready` status and be accessible in a logged-out browser.

## Academic submission

The student submits one **DOCX final report**. It must include real screenshots from the compiled and deployed Next.js site, explicit successful build and test evidence, and clickable working GitHub and Vercel links. The starting report supplied with the kit is a DRAFT — it is **not yet print-ready**.

## License

Prepared as an original educational student project. Do not reuse the styling, content, or report as another student's own work without attribution and legitimate authorization.

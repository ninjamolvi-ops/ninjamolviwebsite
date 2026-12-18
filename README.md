# Ninja Molvi Gold — Investor Relations Site

A single-page investor landing site for Ninja Molvi Gold & Mining, built with **Next.js 14 (App Router)**, **React 18** and **TypeScript**. It is a conversion of the original static `ninja-molvi-investors.html`, with the design and copy unchanged.

## Requirements

- Node.js 18.17 or newer
- npm

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm test` | Run the test suite once |
| `npm run test:watch` | Re-run tests on save |
| `npm run test:coverage` | Run tests with a coverage report |

> `next build` downloads Google Fonts at build time (via `next/font`), so the build machine needs internet access.

## Project structure

```
app/
  layout.tsx          Root layout: fonts, <html>/<body>, page metadata
  page.tsx            The page: all sections, in order
  globals.css         All styles (carried over from the original HTML)
components/
  Header.tsx          Client. Sticky nav, mobile menu, "scrolled" state
  ContactForm.tsx     Client. Investor form + thank-you state
  RevealObserver.tsx  Client. Fade-in on scroll (adds `in` to `.rv` elements)
  WhatsAppFloat.tsx   Floating WhatsApp button
  Footer.tsx          Footer and legal disclaimer
  ui.tsx              Small shared pieces: Ph, WaLink, CtaBand, Brand
lib/
  config.ts           WhatsApp number and prefilled message
  content.tsx         Repeated content: tiers, FAQs, risks, steps, etc.
__tests__/            Jest + React Testing Library tests
```



### Editing content

- Section copy that appears once lives in `app/page.tsx`.
- Repeated blocks (thesis cards, approach list, steps, governance, media cards, risks, FAQs, partner tiers) are arrays in `lib/content.tsx`. Edit the array and the page updates.
- Placeholders such as `[Province / District]` and `[XX]%` are wrapped in the `<Ph>` component (class `ph`) so they are easy to find. Search for `Ph` or `[` to locate them.
- Page title and description: `metadata` in `app/layout.tsx`.
- Social links: `lib/content.tsx` (`media`) and `components/Footer.tsx`.

### Styling

All CSS is in `app/globals.css`, using CSS variables (colours, `--serif`, `--sans`) defined on `:root`. Fonts are Cormorant Garamond and Inter, loaded in `layout.tsx` with `next/font`.

## Testing

Tests use **Jest** and **React Testing Library** and live in `__tests__/`:

- `Header` — nav links, mobile menu, scroll state, listener cleanup
- `ContactForm` — labels, required fields, validation, thank-you message
- `RevealObserver` — observes `.rv` elements, adds `in`, disconnects (with `IntersectionObserver` mocked)
- `page` — all sections present, nav anchors resolve, tiers, FAQs, WhatsApp links, footer disclaimer
- `ui`, `content`, `config` — shared components, data shape, WhatsApp URL

These are unit/component tests. They do not cover real-browser behaviour (scroll animation, opening WhatsApp); add an end-to-end tool such as Playwright for that.


## Known limitation: the contact form

`components/ContactForm.tsx` is front-end only: it shows the thank-you message but sends the data nowhere. Add a route handler (e.g. `app/api/inquiry/route.ts`) or a server action, POST `new FormData(e.currentTarget)` to it, and forward the result to your CRM or email service. A TODO marks the spot in `onSubmit`.



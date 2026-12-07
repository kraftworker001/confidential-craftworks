# Confidential Craftworks: website

Single-page static site. No build step, no dependencies (Google Fonts only: Lobster Two + Grenze Gotisch, with system fallbacks).

Tagline: "Solutions and Services in Confidence."

## Look and feel
- Background: two dark tones that bleed into each other like smoke — `zone-blue` (cobalt/royal blue melting into black) and `zone-gray` (rich charcoal). All text is light silver on dark. Teal and lime are reserved for small glints, edges, focus rings and buttons. Fades are irregular (offset gradients, a grain, drifting ink-blobs) and respect `prefers-reduced-motion`.
- To flip a section's tone, change `zone-blue` / `zone-gray` on its `<section>`; panels follow automatically. Text stays light on both.
- Fonts: Lobster Two (bold italic script) for the wordmark and titles, with a silver chrome gradient and a faint cobalt/teal glow; Grenze Gotisch for everything else.
- Logo: the hero shows the full badge (`logo-800.webp` / `logo-800.jpg`, with `logo.jpg` as the 1024px original). The header and favicon use `logo-mark.png`, a tight circular crop of the shh-hand center. The Open Graph image is the full `logo.jpg` on GitHub Pages.

## Files
- Featured section after the hero: “The jobs others turn down,” a glass panel with a chrome script header.
- `index.html`: all content and sections
- `styles.css`: design (colors/fonts in `:root` variables at the top)
- `script.js`: mobile nav, form summaries, copy buttons, brand name
- `screenshot-desktop.png` (1280 wide), `screenshot-mobile.png` (390 wide)

Open `index.html` in a browser, or host the folder on any static host (Netlify, GitHub Pages, Cloudflare Pages, etc.).

The intended site address is `https://confidentialcraftworks.com`. That domain is not registered yet, so the canonical and `og:url` tags are left commented out in `index.html` as a clearly marked placeholder. Uncomment them once the domain is live.

## Placeholders that need real info
Every on-page placeholder is wrapped in `<span class="placeholder">…</span>` and shows highlighted in yellow. Search `index.html` for `class="placeholder"`.

| Placeholder | Where it appears |
|---|---|
| ~~`[PHONE NUMBER]`~~ | Filled in: (209) 561-2101 |
| `[EMAIL ADDRESS]` | Request section intro, request summary note, Join-as-a-pro summary note, footer |
| `[LICENSING & INSURANCE DETAILS]` | FAQ: "Are you licensed and insured?" |
| `[BUSINESS HOURS]` | Footer |
| `[SOCIAL MEDIA LINKS]` | Footer |
| Canonical / `og:url` | Commented-out placeholder in `<head>`: `https://confidentialcraftworks.com` (domain not registered yet) |
| Open Graph image | Set to `https://kraftworker001.github.io/confidential-craftworks/logo.jpg` |

Once real values are in, remove the `placeholder` class (or the span) so the yellow highlight goes away. Uncomment the canonical and `og:url` tags only after the domain is registered and the site is live there.

## Changing the business name
1. `script.js`: edit `BRAND_NAME` at the top. Every element with `data-brand` (header logo, footer, copyright) and both copyable summaries update automatically.
2. `index.html`: find and replace `Confidential Craftworks` so the `<title>`, meta description, OG tags, logo `aria-label` and no-JS fallback text match. (One find-and-replace covers all of them.) Update the monogram, favicon, and any in-copy mentions if the new initials or wording change.
3. Colors and fonts: edit the variables in `:root` at the top of `styles.css`.

## Services list
The service grid lives in `index.html`. The request-form checkboxes come from the `SERVICES` array in `script.js`. Keep both in sync when adding or removing a service.

## Forms
Neither form sends anything. On submit, each one checks the required fields and builds a plain-text summary with a Copy button (uses the Clipboard API, with a fallback for older browsers / non-HTTPS). The visitor pastes it into a text or email. To receive submissions directly later, point the forms at a form service (Formspree, Netlify Forms, etc.).

## Copy rules followed
No prices, emails, addresses, license numbers, reviews, testimonials, years in business or stats were invented. The phone number on the page, (209) 561-2101, was provided by the owner. "Certified commercial and residential" comes from the owner's own description.

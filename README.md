# AZ Football Development — Website

A fast static website in the "Floodlights" theme (midnight navy with a volt-lime accent) for AZ Football Development, football
coaching in Chelmsford, Essex with coaches AJ & Zain.

There's no online booking form or payment system — visitors email
directly, and session times, programme choice and payment are all sorted
from there.

## Pages

| Page | File | What it does |
|------|------|--------------|
| Home | `index.html` | Hero, why-us, programmes preview |
| Coaches | `coaches.html` | AJ & Zain + the pro players who trained them (AJ's card links to `aj.html`) |
| Programmes | `programmes.html` | Pricing & session types (1-to-1, small group of 3–5) |
| Success Stories | `players.html` | Grid of players we've coached (nav label: Success Stories) |
| Player pages | `alex-protsenko.html`, `will-mitchell.html`, `sam-black.html` | One page per player, with facts and testimonial |
| Contact & book | `contact.html` | Booking and contact in one: form (opens your email app), how booking works, FAQ |

## Quick preview

Just open `index.html` in a browser, or run a tiny local server from this folder:

```bash
python -m http.server 8080
# then visit http://localhost:8080
```

The whole site is static — everything works fully offline, no backend required.

## Deploying

Plain static site, no build step. Works on Vercel, Netlify, GitHub Pages, or
any static host — just publish the repo root.

- **Vercel**: import the repo, leave Root Directory at the default (`./`).
  `vercel.json` gives clean URLs (`/coaches` instead of `/coaches.html`) and redirects the removed `/about` (to home) and `/bookings` (to `/contact#book`).
- **Netlify**: `netlify.toml` is included with the same clean-URL redirects.

## Things to personalise

Search-and-replace these across the `.html` files if anything changes:

- **Email**: `azfootballdevoplment@gmail.com`
- **Venue**: Chelmer Park, Chelmsford
- **Prices** in `programmes.html` and `index.html`
- **Social links** (`href="#"`) in the footer of each page — add real
  Instagram / TikTok / Facebook URLs once you have them

## Assets

- `assets/img/logo.png` — AZ Football Development logo
- `assets/img/coaches/` — AJ & Zain
- `assets/img/mentors/*.png` — the professional players who trained the coaches
- `assets/img/players/*.jpg` — players we've coached (4:5 crop, ~900px wide)

Styles: `css/style.css` (all inner pages, Floodlights theme block at the end),
`css/motion.css` + `css/home.css` (home page). `js/motion.js` adds the scroll
progress bar, headline reveals, parallax and card tilt on every page, and
switches it all off for visitors who prefer reduced motion.

## Adding a testimonial

Each player page has a `<!-- TESTIMONIAL: ... -->` comment. Replace the
"Testimonial coming soon." line under it with the player's real quote.

## Tech

Plain HTML + CSS + vanilla JS. No build step, no framework, no dependencies.
Loads fast, hosts anywhere, easy to edit.

# Website overview

Setup and page details are in the repo's [README](../../README.md). This file adds context and decisions.

- **Live site:** https://a-jand-zain-football.vercel.app
- **Hosting:** Vercel, publishing the repo root from `main`. A `netlify.toml` is also present.
- **Stack:** plain HTML, CSS and JavaScript, no build step
- **Contact form:** opens the visitor's email app. It stores nothing.

## Pages

`index`, `coaches`, `aj`, `programmes`, `players` (shown as Success Stories),
`alex-protsenko`, `will-mitchell`, `sam-black` and `contact` (booking and contact together).

## Decisions, 17 December 2026

| Decision | Reason |
|---|---|
| Group size is 3-5 | AJ's correction from 2-4 |
| Players became Success Stories, address stayed `/players` | More enticing, and old links still work |
| AJ's page has its own layout | He didn't want it to match the player pages |
| Phone number and call option removed | AJ's request |
| Floodlights theme on every page | AJ's pick from six previews |
| About removed, Bookings merged into Contact | AJ wanted one page. Old addresses redirect. |
| Contact left the menu | "Book a session" opens the same page |
| Zain's photo hidden | AJ's request, for now |

## Known leftovers, not changed

- Duplicate images and mentor notes sit in the repo root and `couches/`.
- `package.json` still describes "AJ Football Coaching" with Notion bookings, which is out of date.
- The README's note about footer social links is out of date. Facebook is linked; Instagram and TikTok aren't.
- Will's photo is low resolution. The original was 384px wide.

# AZ Football Development

Football coaching business in Chelmsford, Essex, run by AJ and Zain. This repo holds the
website and the public half of the business knowledge base.

## Look here first

| Working on | Read |
|---|---|
| Anything customer-facing | `docs/brand/business.md`, `docs/brand/voice.md`, `docs/brand/preferences.md` |
| Prices or programmes | `docs/brand/services.md` |
| Coaches, mentors or players | `docs/brand/people.md` |
| Design, graphics or video | `docs/brand/visual-identity.md` |
| The website | `docs/website/overview.md`, `README.md` |
| Instagram, TikTok or Facebook | `docs/instagram/README.md`, then the section you need |
| Automations | `docs/automations/README.md` |

`docs/README.md` is the full index and explains the fact labels.

## Private half

This repo is **public**. Research, unposted ideas and scripts, the schedule, results and
private open questions live in the AZ Football Development project on claude.ai, at
`/mnt/project-files/knowledge-base/`. If that folder isn't available in your session, say so
and carry on with what's here. Don't recreate private content in this repo.

- Before any video work, read `instagram/07-reels-and-editing/guide.md` there.
- After a major update to the private half, copy the whole folder to
  `/mnt/project-files/knowledge-base-backups/YYYY-MM-DD/`. Add `-2`, `-3` and so on if that
  date exists, and never overwrite a backup.
- Untested ideas, and how content is produced, belong in the private half.

## Rules

- Don't invent facts, results, quotes or testimonials. If something is marked Missing, ask AJ.
- When AJ confirms or corrects something, update the matching file, its label and its date.
- Never commit passwords, API keys, phone numbers, or names or details of under-18 players.
- Before reusing a player's quote or image somewhere new, check the private notes on
  wording and permission.

## Website

- Plain HTML, CSS and JavaScript with no build step. Vercel publishes the repo root.
- A push to `main` goes live. Files in the repo are public on the site unless they are in
  `.vercelignore`, so keep `/docs` and `/CLAUDE.md` listed there.
- The nav and footer are repeated in every `.html` file. Change them on every page.
- Prices appear in both `index.html` and `programmes.html`.
- Check pages at desktop and phone widths, and respect reduced motion.
- AJ likes to see options as previews before a big design change goes live.

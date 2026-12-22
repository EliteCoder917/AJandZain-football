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

## Private half: the Business HQ vault

This repo is **public**. The main copy of all business knowledge is **Business HQ**, AJ's private
Obsidian vault on AJ's Mac. These docs are the public-safe part of it. Research, unposted ideas and
scripts, the schedule, results and private questions are only in the vault.

- **In the AZ Football Development project on claude.ai:** read
  `/mnt/project-files/business-hq/CLAUDE.md` first. It gives the vault's location, folder guide, which
  notes to read for each task, and how to save changes. That folder is a copy for when the Mac is off.
- **In Claude Code on AJ's Mac:** open the vault folder and read the `CLAUDE.md` inside it. Ask AJ
  where it is if you can't find it.
- **Anywhere else:** say the vault isn't available and carry on with what's here.

Rules for keeping the two in step:

- The vault wins if it disagrees with these docs. Fix the doc if the fact is public.
- When a public fact changes, update the vault note and the matching doc in the same piece of work.
- Before any video work, read the vault's Editing Guide.
- Never copy private notes, untested ideas, or the vault's address into this repo.
- `/mnt/project-files/knowledge-base/` is the older private half, kept only as a record.

## Rules

- Don't invent facts, results, quotes or testimonials. If something is marked Missing, ask AJ.
- When AJ confirms or corrects something, update the vault note that owns it, then the matching file
  here if it's public. Update the label and date in both.
- Never commit passwords, API keys, phone numbers, or names or details of under-18 players.
- Before reusing a player's quote or image somewhere new, check the vault's Permissions note.

## Website

- Plain HTML, CSS and JavaScript with no build step. Vercel publishes the repo root.
- A push to `main` goes live. Files in the repo are public on the site unless they are in
  `.vercelignore`, so keep `/docs` and `/CLAUDE.md` listed there.
- The nav and footer are repeated in every `.html` file. Change them on every page.
- Prices appear in both `index.html` and `programmes.html`.
- Check pages at desktop and phone widths, and respect reduced motion.
- AJ likes to see options as previews before a big design change goes live.

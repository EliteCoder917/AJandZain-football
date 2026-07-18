# AJ Football Coaching — Website

A fast, dark-themed static website for AJ Football Coaching in Chelmsford, Essex.
Bookings are captured through a form that writes straight into a **Notion** database.

## Pages

| Page | File | What it does |
|------|------|--------------|
| Home | `index.html` | Hero, why-us, coaches & programmes preview |
| About | `about.html` | Story, values, coaching pedigree |
| Coaches | `coaches.html` | AJ & Zain + the pro players who trained them |
| Programmes | `programmes.html` | Pricing & session types |
| Bookings | `bookings.html` | Booking form → Notion |
| Contact | `contact.html` | Contact form + FAQ |

## Quick preview (no setup)

Just open `index.html` in a browser, or run a tiny local server from this folder:

```bash
python -m http.server 8080
# then visit http://localhost:8080
```

The whole site works offline **except** the live booking submission, which needs
the Notion function below to be deployed.

---

## Setting up bookings with Notion

The booking form posts to a serverless function that creates a row in a Notion
database. This keeps your Notion secret key on the server — never in the browser.

### 1. Create the Notion database

In Notion, create a database (Table) called **Bookings** with these properties
(names must match exactly):

| Property name | Type |
|---------------|------|
| `Name` | Title |
| `Email` | Email |
| `Phone` | Phone |
| `Player` | Text |
| `Coach` | Select |
| `Programme` | Select |
| `Date` | Date |
| `Time` | Select |
| `Notes` | Text |
| `Status` | Select (options: New, Confirmed, Done) |

### 2. Create an integration & connect it

1. Go to <https://www.notion.so/my-integrations> → **New integration**.
2. Copy the **Internal Integration Secret** (starts with `ntn_` / `secret_`).
3. Open your Bookings database → **⋯ menu → Connections → Connect to** your integration.
4. Copy the **database ID** from its URL:
   `notion.so/workspace/**DATABASE_ID**?v=...` (the 32-character block).

### 3. Deploy (Vercel — current setup)

All site files live at the **repo root** (no subfolder), so Vercel's Root
Directory should be left at its **default (`./`)** — do NOT set it to `site`.

1. Push to GitHub and "Import" the repo on <https://vercel.com>, **or** run
   `vercel` from this folder.
2. In **Project → Settings → Environment Variables**, add:
   - `NOTION_TOKEN` = your integration secret
   - `NOTION_DATABASE_ID` = your database ID
3. Redeploy. The booking function is live at `/api/booking` (`api/booking.js`),
   already wired up in `js/main.js`.

That's it — every booking now appears in your Notion database instantly.

### Using Netlify instead

A Netlify function (`netlify/functions/booking.js`) and `netlify.toml` are also
included. To use Netlify, change one line in `js/main.js`:

```js
const BOOKING_ENDPOINT = "/.netlify/functions/booking";
```

then add the same two environment variables in the Netlify dashboard.

---

## Easiest option (no code): embed a Notion form

Prefer zero backend? Notion's built-in **Forms** can be embedded directly:

1. In your Bookings database, click **New → Form** and design your booking form.
2. **Share → Publish**, copy the link.
3. In `bookings.html`, replace the `<form id="booking-form"> … </form>` block with:

   ```html
   <iframe src="YOUR_NOTION_FORM_LINK"
           style="width:100%;height:900px;border:0;border-radius:16px;"
           title="Book a session"></iframe>
   ```

Submissions still land straight in Notion — just with Notion's own styling.

---

## Things to personalise

Search-and-replace these placeholders across the `.html` files:

- **`hello@ajfootball.co.uk`** → your real email
- **`07000 000000` / `07000000000`** → your real phone number
- **Prices** in `programmes.html` and `index.html`
- **Social links** (`href="#"`) in the footer of each page
- **Zain's photo** → drop it in `assets/img/coaches/` and swap the placeholder
  block in `index.html` and `coaches.html` for an `<img>` (copy AJ's markup).

## Assets

- `assets/img/coaches/AJ.png` — AJ (head coach)
- `assets/img/mentors/*.png` — the professional players who trained the coaches

## Tech

Plain HTML + CSS + vanilla JS. No build step, no framework, no dependencies.
Loads fast, hosts anywhere, easy to edit.

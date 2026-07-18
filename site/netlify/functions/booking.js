/* ==========================================================================
   Booking → Notion  (Netlify Function)
   --------------------------------------------------------------------------
   Receives the booking form POST and creates a page (row) in a Notion
   database. Works on Netlify Functions out of the box. For Vercel, see the
   note at the bottom — the handler body is almost identical.

   Required environment variables (set in your Netlify dashboard):
     NOTION_TOKEN        – your Notion internal integration secret
     NOTION_DATABASE_ID  – the id of the bookings database

   The Notion database should have these properties (exact names):
     Name        → Title
     Email       → Email
     Phone       → Phone
     Player      → Rich text
     Coach       → Select        (options: AJ, Zain, No preference)
     Programme   → Select
     Date        → Date
     Time        → Select
     Notes       → Rich text
     Status      → Select        (options: New, Confirmed, Done)  [optional]
   ========================================================================== */

const NOTION_VERSION = "2022-06-28";

exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  const token = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;
  if (!token || !databaseId) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Server not configured. Set NOTION_TOKEN and NOTION_DATABASE_ID." }),
    };
  }

  let data;
  try {
    data = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Invalid JSON" }) };
  }

  // ---- basic validation ----
  if (!data.name || !data.email || !data.programme) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Missing required fields" }) };
  }

  const text = (v) => (v ? [{ text: { content: String(v).slice(0, 1900) } }] : []);
  const select = (v) => (v ? { select: { name: String(v).slice(0, 100) } } : undefined);

  const properties = {
    Name: { title: text(data.name) },
    Email: data.email ? { email: String(data.email) } : undefined,
    Phone: data.phone ? { phone_number: String(data.phone) } : undefined,
    Player: { rich_text: text(data.player) },
    Coach: select(data.coach),
    Programme: select(data.programme),
    Date: data.date ? { date: { start: String(data.date) } } : undefined,
    Time: select(data.time),
    Notes: { rich_text: text(data.message) },
    Status: { select: { name: "New" } },
  };
  // strip undefined props (avoids Notion validation errors)
  Object.keys(properties).forEach((k) => properties[k] === undefined && delete properties[k]);

  try {
    const res = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ parent: { database_id: databaseId }, properties }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("Notion error:", detail);
      return { statusCode: 502, headers, body: JSON.stringify({ error: "Could not save booking" }) };
    }

    return { statusCode: 200, headers, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, headers, body: JSON.stringify({ error: "Unexpected error" }) };
  }
};

/* --------------------------------------------------------------------------
   VERCEL VERSION
   Create /api/booking.js instead and use this shape:

     export default async function handler(req, res) {
       if (req.method !== "POST") return res.status(405).json({ error: "..." });
       const data = req.body;                       // Vercel parses JSON for you
       ... (same properties + fetch to Notion) ...
       return res.status(200).json({ ok: true });
     }

   Then set BOOKING_ENDPOINT = "/api/booking" in js/main.js.
   -------------------------------------------------------------------------- */

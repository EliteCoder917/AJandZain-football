/* ==========================================================================
   Booking → Notion  (Vercel Serverless Function)
   --------------------------------------------------------------------------
   Lives at /api/booking on Vercel. Receives the booking form POST and
   creates a page (row) in a Notion database.

   Set these Environment Variables in the Vercel dashboard
   (Project → Settings → Environment Variables):
     NOTION_TOKEN        – your Notion internal integration secret
     NOTION_DATABASE_ID  – the id of the bookings database

   Notion database properties (exact names):
     Name (Title), Email (Email), Phone (Phone), Player (Text),
     Coach (Select), Programme (Select), Date (Date), Time (Select),
     Notes (Text), Status (Select: New/Confirmed/Done)
   ========================================================================== */

const NOTION_VERSION = "2022-06-28";

export default async function handler(req, res) {
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const token = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;
  if (!token || !databaseId) {
    return res.status(500).json({ error: "Server not configured. Set NOTION_TOKEN and NOTION_DATABASE_ID." });
  }

  // Vercel parses JSON bodies automatically, but guard for string bodies too.
  let data = req.body;
  if (typeof data === "string") {
    try { data = JSON.parse(data || "{}"); } catch { return res.status(400).json({ error: "Invalid JSON" }); }
  }
  data = data || {};

  if (!data.name || !data.email || !data.programme) {
    return res.status(400).json({ error: "Missing required fields" });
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
  Object.keys(properties).forEach((k) => properties[k] === undefined && delete properties[k]);

  try {
    const r = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ parent: { database_id: databaseId }, properties }),
    });

    if (!r.ok) {
      const detail = await r.text();
      console.error("Notion error:", detail);
      return res.status(502).json({ error: "Could not save booking" });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Unexpected error" });
  }
}

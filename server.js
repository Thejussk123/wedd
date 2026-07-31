// ============================================================
// Wedding Invitation Server — Nisha Fathima & Sinan Muhammad
// ============================================================
const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_DIR = path.join(__dirname, "data");
const RSVP_FILE = path.join(DATA_DIR, "rsvps.json");

// Ensure the data directory + file exist before we ever try to read/write.
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(RSVP_FILE)) {
  fs.writeFileSync(RSVP_FILE, "[]", "utf8");
}

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ---------- Helpers ----------
function readRsvps() {
  try {
    const raw = fs.readFileSync(RSVP_FILE, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
}

function writeRsvps(list) {
  fs.writeFileSync(RSVP_FILE, JSON.stringify(list, null, 2), "utf8");
}

// ---------- API routes ----------

// Submit an RSVP
app.post("/api/rsvp", (req, res) => {
  const { name, guests, attending, message } = req.body || {};

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "Name is required." });
  }
  if (attending !== "yes" && attending !== "no") {
    return res.status(400).json({ error: "Attendance must be yes or no." });
  }

  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    name: name.trim(),
    guests: Math.max(1, Math.min(10, parseInt(guests, 10) || 1)),
    attending,
    message: typeof message === "string" ? message.trim() : "",
    submittedAt: new Date().toISOString(),
  };

  const list = readRsvps();
  list.push(entry);
  writeRsvps(list);

  res.status(201).json({ ok: true, entry });
});

// List all RSVPs (simple admin/summary view — no auth, intended for local use)
app.get("/api/rsvp", (req, res) => {
  const list = readRsvps();
  const summary = {
    total: list.length,
    attending: list.filter((r) => r.attending === "yes").length,
    declined: list.filter((r) => r.attending === "no").length,
    totalGuests: list
      .filter((r) => r.attending === "yes")
      .reduce((sum, r) => sum + r.guests, 0),
  };
  res.json({ summary, rsvps: list });
});

// Fallback to the invitation page for any unmatched route
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`✨ Wedding invitation site running at http://localhost:${PORT}`);
});

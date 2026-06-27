import express from "express";
import path from "path";
import cors from "cors";
import Database from "better-sqlite3";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Initialize SQLite database
const db = new Database("tenderville.db");

// Create inquiries table
db.exec(`
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_name TEXT NOT NULL,
    contact_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// API Routes
app.post("/api/inquiries", (req, res) => {
  const { company_name, contact_name, email, phone, message } = req.body;

  if (!company_name || !contact_name || !email || !message) {
    return res.status(400).json({ error: "Required fields are missing." });
  }

  try {
    const stmt = db.prepare(`
      INSERT INTO inquiries (company_name, contact_name, email, phone, message)
      VALUES (?, ?, ?, ?, ?)
    `);
    const result = stmt.run(company_name, contact_name, email, phone || null, message);
    res.status(201).json({ id: result.lastInsertRowid, success: true });
  } catch (error) {
    console.error("Error inserting inquiry:", error);
    res.status(500).json({ error: "Failed to save inquiry." });
  }
});

app.get("/api/inquiries", (req, res) => {
  try {
    const stmt = db.prepare("SELECT * FROM inquiries ORDER BY created_at DESC");
    const inquiries = stmt.all();
    res.json(inquiries);
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    res.status(500).json({ error: "Failed to fetch inquiries." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();

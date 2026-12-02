// SQLite storage for the beta waitlist.
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

try { process.loadEnvFile(); } catch { /* no .env file: use real environment variables */ }

const DB_PATH = process.env.DB_PATH || path.join(process.cwd(), "data", "subscribers.db");
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.exec(`
  CREATE TABLE IF NOT EXISTS subscribers (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    email      TEXT NOT NULL UNIQUE COLLATE NOCASE,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  )
`);

const insert = db.prepare("INSERT OR IGNORE INTO subscribers (email) VALUES (?)");
const selectAll = db.prepare("SELECT id, email, created_at FROM subscribers ORDER BY id");
const countAll = db.prepare("SELECT COUNT(*) AS n FROM subscribers");
const deleteOne = db.prepare("DELETE FROM subscribers WHERE email = ?");

/** @returns {boolean} true if the address is new, false if it was already registered */
export function addSubscriber(email) {
  return insert.run(email).changes > 0;
}
export const listSubscribers = () => selectAll.all();
export const countSubscribers = () => countAll.get().n;
/** @returns {boolean} true if an address was removed */
export const removeSubscriber = (email) => deleteOne.run(email).changes > 0;

export function toCsv(rows) {
  // Prefix cells that start with a formula character so spreadsheets don't execute them.
  const cell = (v) => {
    let s = String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return ["id,email,created_at", ...rows.map((r) => [r.id, r.email, r.created_at].map(cell).join(","))].join("\n") + "\n";
}

export { DB_PATH };

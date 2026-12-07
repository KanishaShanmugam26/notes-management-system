// Opens (or creates) the SQLite file and makes sure the notes table exists.
// This runs once, the first time the module is required, i.e. when the server starts.
// Node's built-in SQLite (Node 22.13+). Nothing to compile, so npm install can't fail on it.
const { DatabaseSync } = require('node:sqlite');
const fs = require('fs');
const path = require('path');

const dbPath = process.env.DB_PATH || path.join(__dirname, 'notes.db');

// Create the folder (e.g. /data on Railway) if it doesn't exist yet
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);
db.exec('PRAGMA journal_mode = WAL'); // safer, faster writes

db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    title      TEXT NOT NULL,
    content    TEXT NOT NULL,
    created_at DATETIME,
    updated_at DATETIME
  )
`);

console.log(`SQLite database ready at ${dbPath}`);

module.exports = db;

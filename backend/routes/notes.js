// All /api/notes endpoints. Every SQL statement uses ? placeholders
// (parameterized queries), so user input can never change the SQL itself.
const express = require('express');
const db = require('../database/db');

const router = express.Router();

// ---- helpers -------------------------------------------------------------

// Returns an error message string, or null if the body is valid
function validateNote(body) {
  const { title, content } = body || {};
  if (typeof title !== 'string' || title.trim() === '') return 'Title is required.';
  if (typeof content !== 'string' || content.trim() === '') return 'Content is required.';
  if (title.trim().length > 200) return 'Title must be 200 characters or fewer.';
  if (content.length > 50000) return 'Content must be 50,000 characters or fewer.';
  return null;
}

// Rejects ids like "abc" or "-1" before they reach the database
function parseId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    res.status(400).json({ error: 'Note id must be a positive integer.' });
    return null;
  }
  return id;
}

// Prepared statements are compiled once and reused
const selectAll = db.prepare('SELECT * FROM notes ORDER BY created_at DESC');
const selectOne = db.prepare('SELECT * FROM notes WHERE id = ?');
const insert = db.prepare(
  'INSERT INTO notes (title, content, created_at, updated_at) VALUES (?, ?, ?, ?)'
);
const update = db.prepare('UPDATE notes SET title = ?, content = ?, updated_at = ? WHERE id = ?');
const remove = db.prepare('DELETE FROM notes WHERE id = ?');

// ---- routes --------------------------------------------------------------

// GET /api/notes – list all notes
router.get('/', (req, res) => {
  res.json(selectAll.all());
});

// GET /api/notes/:id – one note
router.get('/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;
  const note = selectOne.get(id);
  if (!note) return res.status(404).json({ error: 'Note not found.' });
  res.json(note);
});

// POST /api/notes – create
router.post('/', (req, res) => {
  const problem = validateNote(req.body);
  if (problem) return res.status(400).json({ error: problem });

  const now = new Date().toISOString();
  const info = insert.run(req.body.title.trim(), req.body.content, now, now);
  res.status(201).json(selectOne.get(info.lastInsertRowid));
});

// PUT /api/notes/:id – update
router.put('/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;
  const problem = validateNote(req.body);
  if (problem) return res.status(400).json({ error: problem });

  const info = update.run(req.body.title.trim(), req.body.content, new Date().toISOString(), id);
  if (info.changes === 0) return res.status(404).json({ error: 'Note not found.' });
  res.json(selectOne.get(id));
});

// DELETE /api/notes/:id – delete
router.delete('/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;
  const info = remove.run(id);
  if (info.changes === 0) return res.status(404).json({ error: 'Note not found.' });
  res.status(204).end(); // 204 = success, nothing to send back
});

module.exports = router;

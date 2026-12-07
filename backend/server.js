require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('./database/db'); // initialises the database + table on startup
const notesRouter = require('./routes/notes');

const app = express();
const PORT = process.env.PORT || 3000;

// Only the listed frontend origins may call the API from a browser
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/notes', notesRouter);

// Unknown route
app.use((req, res) => res.status(404).json({ error: 'Route not found.' }));

// Central error handler (also catches malformed JSON bodies)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body is not valid JSON.' });
  }
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

app.listen(PORT, '0.0.0.0', () => console.log(`API listening on port ${PORT}`));

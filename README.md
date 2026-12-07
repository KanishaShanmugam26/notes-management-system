# Notes Management System

A full-stack notes app with a Vue 3 frontend, an Express REST API and a SQLite database. Notes are stored permanently in the database and support full create, read, update and delete.

> **Deployment status:** Not deployed yet. Add your live URLs here once you complete the steps in [Deployment](#deployment).
> - Frontend (Vercel): `[TODO]`
> - Backend (Railway): `[TODO]`

## Features

- Dashboard with a welcome message, total note count and recently updated notes
- Create, view, edit and delete notes (title and content)
- Full note page with creation and last-updated dates
- Search by title or content, sort by newest or oldest
- Validation on both the frontend and the backend
- Toast notifications, loading indicators, error states and empty states
- Confirmation dialog before deleting
- Responsive layout (sidebar becomes a slide-out menu on tablet and mobile)

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | Vue 3 (Composition API, `<script setup>`), Vue Router, Vite, Tailwind CSS, JavaScript ES6+ |
| Backend | Node.js, Express.js, REST API |
| Database | SQLite via Node's built-in `node:sqlite` module |

## Folder structure

```
notes-management-system/
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI pieces (NoteCard, ConfirmModal, ToastContainer, ...)
│   │   ├── composables/   # Shared logic (useNotes, useToast, useDeleteConfirm)
│   │   ├── services/      # api.js – the only file that calls the backend
│   │   ├── utils/         # Date and text helpers
│   │   ├── views/         # One file per page (Dashboard, Notes, NoteDetail, NoteForm)
│   │   ├── App.vue        # Layout: sidebar + page area
│   │   ├── router.js
│   │   └── main.js
│   ├── index.html
│   ├── vercel.json        # Makes page refreshes work on Vercel
│   └── package.json
├── backend/
│   ├── database/db.js     # Opens SQLite and creates the table on startup
│   ├── routes/notes.js    # The five API endpoints + validation
│   ├── server.js          # Express setup, CORS, error handling
│   └── package.json
├── README.md
└── .gitignore
```

## Installation and running locally

You need **Node.js 22.13 or newer** (check with `node -v`). The newest LTS version from nodejs.org works.

**1. Backend** (terminal 1)

```bash
cd backend
npm install
cp .env.example .env     # on Windows: copy .env.example .env
npm start
```

The API runs at http://localhost:3000. Check http://localhost:3000/api/health – it should return `{"status":"ok"}`.

**2. Frontend** (terminal 2)

```bash
cd frontend
npm install
cp .env.example .env     # on Windows: copy .env.example .env
npm run dev
```

Open http://localhost:5173.

> You may see an `ExperimentalWarning: SQLite is an experimental feature` message when the backend starts. It is harmless. The backend uses Node's built-in SQLite, so there is nothing extra to compile or install.

## Database

- File: `notes.db` (created automatically at `backend/database/notes.db` the first time the backend starts)
- To store it somewhere else, set `DB_PATH` in `backend/.env`
- The `notes` table is created automatically if missing:

| Column | Type | Notes |
|---|---|---|
| id | INTEGER | Primary key, autoincrement |
| title | TEXT | Not null |
| content | TEXT | Not null |
| created_at | DATETIME | ISO 8601 timestamp, set on create |
| updated_at | DATETIME | ISO 8601 timestamp, set on create and every update |

All queries use `?` placeholders (parameterized queries), so user input cannot alter the SQL.

## API documentation

Base URL: `http://localhost:3000/api`

| Method | Endpoint | Description | Success | Errors |
|---|---|---|---|---|
| GET | `/notes` | List all notes, newest first | 200 + array | 500 |
| GET | `/notes/:id` | Get one note | 200 + note | 400 bad id, 404 |
| POST | `/notes` | Create a note | 201 + note | 400 validation |
| PUT | `/notes/:id` | Update a note | 200 + note | 400, 404 |
| DELETE | `/notes/:id` | Delete a note | 204 (no body) | 400, 404 |

Request body for POST and PUT:

```json
{ "title": "Shopping list", "content": "Milk, eggs, bread" }
```

Error responses look like `{ "error": "Title is required." }`.

Validation rules: title and content must be non-empty strings; title is at most 200 characters; content is at most 50,000 characters.

## Screenshots

Take these once the app is running and save them in a `screenshots/` folder.

| Page | Screenshot |
|---|---|
| Dashboard | `[TODO: screenshots/dashboard.png]` |
| All notes (search and sort) | `[TODO: screenshots/notes.png]` |
| Create / edit form | `[TODO: screenshots/form.png]` |
| Delete confirmation | `[TODO: screenshots/delete-modal.png]` |
| Mobile layout | `[TODO: screenshots/mobile.png]` |

## Deployment

The code is prepared for deployment, but **it has not been deployed**. Follow these steps, then fill in the URLs at the top of this file.

### Step 1 – Push to GitHub

Create a repository and push the whole `notes-management-system` folder. `.gitignore` already excludes `node_modules`, `.env` and database files.

### Step 2 – Backend on Railway (with persistent SQLite)

SQLite stores data in a file. Railway's normal file system is **wiped on every redeploy**, so without a volume your notes would disappear. A volume is a disk that survives redeploys.

1. In Railway, choose **New Project → Deploy from GitHub repo** and select your repository.
2. Open the service **Settings** and set **Root Directory** to `backend`. Railway detects Node and runs `npm start`. The `engines` field in `backend/package.json` asks for Node 22.13 or newer.
3. Add a volume: in the project canvas, **Add → Volume**, attach it to the backend service and set the mount path to `/data`.
4. In the service **Variables**, add:
   - `DB_PATH` = `/data/notes.db`
   - `CORS_ORIGIN` = your Vercel URL (add this after Step 3, e.g. `https://your-app.vercel.app`; separate multiple origins with commas)
   - (`PORT` is set by Railway automatically.)
5. In **Settings → Networking**, click **Generate Domain** to get a public URL.
6. Visit `https://<your-railway-url>/api/health` to confirm the API is up.

Keep the service at a single replica: SQLite does not support several servers writing to one file.

### Step 3 – Frontend on Vercel

1. In Vercel choose **Add New → Project** and import the same repository.
2. Set **Root Directory** to `frontend`. Vercel detects Vite (build command `npm run build`, output `dist`).
3. Add an environment variable `VITE_API_URL` = your Railway URL (no trailing slash and no `/api`).
4. Deploy, then copy the Vercel URL into Railway's `CORS_ORIGIN` variable (Step 2, item 4) and redeploy the backend if needed.

> `VITE_` variables are baked in at build time, so if you change `VITE_API_URL` you must redeploy the frontend.

### Step 4 – Verify

Create a note on the live site, then trigger a redeploy of the backend in Railway and confirm the note is still there. That proves the volume works.

## Testing checklist

Fill this in as you test. Only tick what you actually checked.

- [ ] Create a note
- [ ] View all notes and open a single note
- [ ] Edit a note
- [ ] Delete a note (confirm dialog appears, dashboard updates)
- [ ] Search by title and by content
- [ ] Sort newest / oldest
- [ ] Notes remain after restarting the backend
- [ ] No errors in the browser console
- [ ] Layout works at desktop, tablet and mobile widths
- [ ] Deployed frontend talks to deployed backend

## Development process (AI usage)

This project was built with the help of an AI assistant (Claude). The sections below show how. **The "Verification and changes" parts are placeholders – write only what you really did.**

### Example 1 – Backend API and database layer

**Prompt used:** *"Act as a senior full-stack web developer. Build a RESTful Express.js API with SQLite for a notes app: GET/POST/PUT/DELETE endpoints, request validation, proper HTTP status codes, parameterized queries, CORS, and automatic table creation on startup."*

**AI-generated output:** `backend/server.js`, `backend/database/db.js` and `backend/routes/notes.js`. It uses prepared statements with Node's built-in SQLite, a `validateNote` function, a `parseId` check, and a central error handler.

**Verification and changes:** **Verification and changes:** I ran the backend locally and checked the API health endpoint. I tested creating, retrieving, updating and deleting notes. I also checked the validation responses for invalid input.

**Why:** I wanted to make sure the API worked correctly instead of relying only on AI-generated code. I kept the parameterized SQL queries to help prevent SQL injection.

### Example 2 – Frontend structure and state

**Prompt used:** *"Create a Vue 3 Composition API frontend with Tailwind: a dashboard, notes list with search and sort, create/edit form, detail page, delete confirmation modal and toast notifications, all connected to the REST API through a services layer."*

**AI-generated output:** The `frontend/src` folder: views, components, the `api.js` service, and composables (`useNotes`, `useToast`, `useDeleteConfirm`) that share state between pages.

**Verification and changes:** **Verification and changes:** I ran the app and tested every page. I found a bug: when I clicked "Edit" on a note and then clicked "New note" in the sidebar, the form still showed the old note's title and content, and saving it created a duplicate note. The cause is that Vue Router reuses the same `NoteFormView` component when moving between `/notes/:id/edit` and `/notes/new`, so `onMounted` does not run again and the form is not reset. I fixed it in `App.vue` by adding a key to the router view:

`<router-view :key="$route.fullPath" />`

This makes Vue create a fresh component whenever the URL changes. After the fix I repeated the same steps and the form was empty for a new note. I also checked the browser console for errors and tested the layout at phone width.

**Why:** The AI-generated code worked for the normal flows, but it missed this edge case between two routes that share one component. I wanted the form to always match the page the user is on, and a key on the router view is the simplest fix because it needs no extra watchers or reset code.

### Example 3 – Deployment with persistent SQLite

**Prompt used:** *"Prepare the app for deployment: frontend on Vercel, backend on Railway, SQLite with persistent storage, environment variables, and CORS so the frontend can call the deployed backend."*

**AI-generated output:** The `DB_PATH` and `CORS_ORIGIN` environment variables, `vercel.json`, `.env.example` files and the deployment steps above.


## How it works (interview notes)

- **Request flow:** a Vue page calls `useNotes` → `services/api.js` sends `fetch()` to Express → `routes/notes.js` validates and runs a SQL statement → the result goes back as JSON → the page updates.
- **Shared state:** `useNotes` keeps the notes list outside the function, so all pages read the same list. Deleting on one page updates the dashboard instantly.
- **One form, two modes:** `NoteFormView` checks whether the URL has an `:id`. If yes, it loads the note and saves with PUT; if no, it saves with POST.
- **Security:** parameterized SQL stops SQL injection, Vue's `{{ }}` escapes HTML to stop XSS, and CORS only allows the configured frontend origin.
- **Validation twice:** the frontend gives instant feedback, and the backend re-checks because anyone can call the API directly.
- **Why a volume on Railway:** SQLite is a file, and container disks are temporary.
#   n o t e s - m a n a g e m e n t - s y s t e m  
 
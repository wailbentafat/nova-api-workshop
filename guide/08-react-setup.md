# Step 8 — React + TypeScript setup and CORS

Jump here any time: `git checkout step-08`

**Goal:** a React + TypeScript app next to the backend, and a backend that lets it call.

**1. Allow the browser to call the API.** At the top of `backend/server.ts`:

```ts
import express from "express"; // the web framework
import cors from "cors"; // lets the browser call us from another origin
```

and under `const app = express();`:

```ts
app.use(cors()); // add Access-Control-Allow-Origin so React (port 5173) can call us
app.use(express.json()); // read the request body and JSON.parse it into req.body
```

React runs on `http://localhost:5173`, the API on `http://localhost:3000`. Different port = different **origin**,
and the browser blocks the response unless the server sends `Access-Control-Allow-Origin`. `cors()` adds it.

**2. Create the React app** (from the repo root, not inside `backend/`):

```bash
npm create vite@latest frontend -- --template react-ts   # React + TypeScript starter
cd frontend
npm install
npm run dev
```

**Test:** http://localhost:5173 shows the Vite + React starter page.

Keep **two terminals** open: `backend` → `npm start`, `frontend` → `npm run dev`.

The files we will create in `frontend/src/`:

```
src/
  types/book.ts          the Book type, same shape as the server
  api/client.ts          the only file that calls fetch
  api/books.ts           one function per endpoint
  hooks/useBooks.ts      React state: books, loading, error
  components/            only draw, get data as props
  App.tsx                puts it together
```

---
[← step 7](07-put-delete.md) · [index](README.md) · [step 9 →](09-api-client.md)

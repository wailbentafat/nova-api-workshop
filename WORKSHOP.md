# NOVA 2.0 — APIs session: how the bookstore talks to its server

Code: TypeScript (the slides show it as plain JavaScript to keep it short).
Total: 100 min. Theory 30 min, backend coding 40 min, React coding 25 min, wrap-up 5 min.
Final code: `backend/server.ts` + `frontend/` (Vite + React).
Slides: `slides/nova-api-workshop.pdf` (27 slides).

## Part 1 — Slides (20 min)

1. **The problem**: our books are hardcoded in JS. Every user sees the same list, nobody can add a book. We need a server that holds the data.
2. **Client ↔ Server**: browser = client (asks), Node = server (answers). Restaurant analogy: customer → waiter (API) → kitchen (server/DB).
3. **HTTP request anatomy**: method + URL + headers + body.
   `POST /api/books` · `Content-Type: application/json` · `{"title":"Dune"}`
4. **HTTP methods = CRUD**: GET read · POST create · PUT update · DELETE delete.
5. **Status codes**: 200 OK · 201 Created · 204 No Content · 400 Bad Request · 404 Not Found · 500 Server Error.
6. **JSON**: text format for data. Show a book object. `JSON.stringify` (object → text) / `JSON.parse` (text → object).
7. **REST URLs for our bookstore**:
   - `GET /api/books` — all books (`?search=dune&category=fiction`)
   - `GET /api/books/3` — one book
   - `POST /api/books` — add
   - `PUT /api/books/3` — update
   - `DELETE /api/books/3` — delete
8. **Live demo**: open `https://openlibrary.org/search.json?q=dune` in the browser, then DevTools → Network tab. "This is exactly what we're building."

## Part 2 — Live coding (60 min)

Delegates code along. After each step, test it before moving on.

### Step 1 — Setup (5 min)
```bash
mkdir backend && cd backend
npm init -y
npm install express cors
```

### Step 2 — First server (5 min)
```js
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Bookstore API is running");
});

app.listen(3000, () => console.log("API on http://localhost:3000"));
```
Run `npm start`, open `http://localhost:3000`. **Point out:** you just made a GET request.

### Step 3 — Return JSON (5 min)
Add the `books` array (copy from final `server.ts`) and:
```js
app.get("/api/books", (req, res) => {
  res.json(books);
});
```
Open `/api/books` in the browser. **Point out:** `res.json` = `JSON.stringify` + `Content-Type` header.

### Step 4 — One book + 404 (8 min)
```js
app.get("/api/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});
```
Try `/api/books/2` then `/api/books/99`. **Point out:** URL params are strings → `Number()`.

### Step 5 — Search & category with query params (7 min)
Replace the Step 3 handler with the `req.query` version from `server.ts`.
Try `/api/books?category=fiction` and `?search=code`.
Link back: "this is the search + filter you built in the JavaScript session — now the server does it."

### Step 6 — POST: create a book (10 min)
Add `app.use(express.json());` at the top, then the POST handler. Test it with curl (or Thunder Client / Postman):
```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"1984","author":"George Orwell","price":1300,"category":"fiction"}'
```
Then send `-d '{}'` → 400. **Point out:** never trust the client, validate.

### Step 7 — PUT & DELETE (8 min)
Add both handlers. Test:
```bash
curl -X PUT http://localhost:3000/api/books/1 -H "Content-Type: application/json" -d '{"price":999}'
curl -X DELETE http://localhost:3000/api/books/1 -i
```
Restart the server → the changes are gone. **Hook for the next session:** "That's why we need PostgreSQL."

### Step 8 — React: one fetch wrapper (8 min)
`npm create vite@latest frontend -- --template react-ts`, add `app.use(cors())` on the server.
Write `src/api/client.ts`: base URL, JSON headers, `JSON.stringify` body, throw on `!res.ok`, `null` on 204.

### Step 9 — API functions + hook (9 min)
`src/api/books.ts`: one function per endpoint. `src/hooks/useBooks.ts`: books + loading state, reload after add/delete.

### Step 10 — Components (8 min)
`App.tsx` calls `useBooks()`, passes books to `BookCard` as props. `npm run dev`, watch the Network tab.
Rule to repeat: components never call `fetch`.

## Part 3 — Wrap-up (5 min)
- Recap slide: request → server → JSON response → render.
- Challenge for delegates: add `GET /api/categories` that returns the unique categories.
- Next: PostgreSQL replaces the `books` array.

## Prep checklist
- Node 18+ installed on delegates' machines (send this ahead).
- Final code on a git branch, so anyone stuck can `git checkout step-N`.
- Font size big in the editor, terminal and browser side by side.
Step-by-step code with copy-paste snippets: see [guide/README.md](guide/README.md). The guide splits the React part into steps 8–14 (the slides group them as 8–10).

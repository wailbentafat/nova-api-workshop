# Step 3 — Send the books as JSON

Jump here any time: `git checkout step-03`

**Goal:** `GET /api/books` returns the books as JSON.

Add the books under `const app = express();`:

```ts
let books: Book[] = [ // our "database" for now: an array in memory
  { id: 1, title: "Dune", author: "Frank Herbert", price: 1800, category: "fiction", cover: "https://covers.openlibrary.org/b/isbn/9780441172719-M.jpg" },
  { id: 2, title: "A Brief History of Time", author: "Stephen Hawking", price: 1500, category: "science", cover: "https://covers.openlibrary.org/b/isbn/9780553380163-M.jpg" },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", price: 2500, category: "technology", cover: "https://covers.openlibrary.org/b/isbn/9780132350884-M.jpg" },
  { id: 4, title: "The Alchemist", author: "Paulo Coelho", price: 1200, category: "fiction", cover: "https://covers.openlibrary.org/b/isbn/9780062315007-M.jpg" },
];
let nextId = 5; // the id the next new book will get
```

Add the route under the `/` route:

```ts
app.get("/api/books", (_req: Request, res: Response) => { // GET /api/books
  res.json(books); // JSON.stringify(books) + Content-Type: application/json
});
```

**Full file now:**

```ts
import express from "express"; // the web framework that handles HTTP requests
import type { Request, Response } from "express"; // types for req and res
interface Book { // the shape every book must have
  id: number; // unique number, set by the server
  title: string; // book title
  author: string; // author name
  price: number; // price in DA
  category: string; // fiction, science, technology...
  cover: string; // image URL
}
const app = express(); // create the server application
let books: Book[] = [ // our "database" for now: an array in memory
  { id: 1, title: "Dune", author: "Frank Herbert", price: 1800, category: "fiction", cover: "https://covers.openlibrary.org/b/isbn/9780441172719-M.jpg" },
  { id: 2, title: "A Brief History of Time", author: "Stephen Hawking", price: 1500, category: "science", cover: "https://covers.openlibrary.org/b/isbn/9780553380163-M.jpg" },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", price: 2500, category: "technology", cover: "https://covers.openlibrary.org/b/isbn/9780132350884-M.jpg" },
  { id: 4, title: "The Alchemist", author: "Paulo Coelho", price: 1200, category: "fiction", cover: "https://covers.openlibrary.org/b/isbn/9780062315007-M.jpg" },
];
let nextId = 5; // the id the next new book will get
app.get("/", (_req: Request, res: Response) => { // GET / → run this function
  res.send("Bookstore API is running"); // send plain text back
});
app.get("/api/books", (_req: Request, res: Response) => { // GET /api/books
  res.json(books); // JSON.stringify(books) + Content-Type: application/json
});
app.listen(3000, () => { // open TCP port 3000 and wait for requests
  console.log("API on http://localhost:3000"); // print once the server is ready
});
```

**Test:** http://localhost:3000/api/books → 4 books as JSON.
DevTools → Network → click the request → look at **Headers** (`Content-Type: application/json`) and **Response**.

---
[← step 2](02-first-server.md) · [index](README.md) · [step 4 →](04-one-book.md)

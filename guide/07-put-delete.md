# Step 7 — PUT and DELETE

Jump here any time: `git checkout step-07`

**Goal:** update and delete a book.

Add both routes after the POST route:

```ts
app.put("/api/books/:id", (req: Request, res: Response) => { // PUT /api/books/:id updates a book
  const id = Number(req.params.id); // which book to update
  const book = books.find((b) => b.id === id); // find it
  if (!book) { // nothing to update
    res.status(404).json({ error: "Book not found" }); // 404 = Not Found
    return; // stop here
  }
  Object.assign(book, req.body, { id: book.id }); // copy the new fields, but keep the same id
  res.json(book); // 200 OK with the updated book
});

app.delete("/api/books/:id", (req: Request, res: Response) => { // DELETE /api/books/:id removes a book
  const id = Number(req.params.id); // which book to delete
  const before = books.length; // count before deleting
  books = books.filter((b) => b.id !== id); // keep every book except that one
  if (books.length === before) { // nothing was removed, so the id didn't exist
    res.status(404).json({ error: "Book not found" }); // 404 = Not Found
    return; // stop here
  }
  res.status(204).end(); // 204 = No Content: success, empty body
});
```

**Test:**

```bash
curl -X PUT http://localhost:3000/api/books/1 -H "Content-Type: application/json" -d '{"price":999}'
curl -i -X DELETE http://localhost:3000/api/books/1
curl -i http://localhost:3000/api/books/1
```

→ the book with price 999, then `HTTP/1.1 204 No Content`, then `404`.

Now **restart the server**: everything is back to the 4 books. The data lives in memory, which is why the next session adds PostgreSQL.

Run `npm run typecheck` → no errors means every type is right.

**Full file at the end of the API part:**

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
app.use(express.json()); // read the request body and JSON.parse it into req.body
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
app.get("/api/books", (req: Request, res: Response) => { // GET /api/books?search=...&category=...
  const search = typeof req.query.search === "string" ? req.query.search : ""; // ?search= text, or empty
  const category = typeof req.query.category === "string" ? req.query.category : ""; // ?category= text, or empty
  let result = books; // start with every book
  if (category) { // only filter when a category was given
    result = result.filter((b) => b.category === category); // keep books in that category
  }
  if (search) { // only filter when a search was given
    const q = search.toLowerCase(); // compare in lowercase so "DUNE" finds "Dune"
    result = result.filter((b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)); // match title or author
  }
  res.json(result); // send the filtered list as JSON
});
app.get("/api/books/:id", (req: Request, res: Response) => { // :id is a route parameter, /api/books/2 → "2"
  const id = Number(req.params.id); // params are strings, convert to a number
  const book = books.find((b) => b.id === id); // find the book with that id, or undefined
  if (!book) { // no book with that id
    res.status(404).json({ error: "Book not found" }); // 404 = Not Found
    return; // stop here so we don't send a second response
  }
  res.json(book); // 200 OK with the book as JSON
});
app.post("/api/books", (req: Request, res: Response) => { // POST /api/books creates a book
  const { title, author, price, category, cover } = req.body; // the fields the client sent
  if (!title || !author || typeof price !== "number") { // never trust the client: check the data
    res.status(400).json({ error: "title, author and a numeric price are required" }); // 400 = Bad Request
    return; // stop, nothing was saved
  }
  const book: Book = { id: nextId++, title, author, price, category: category || "other", cover: cover || "" }; // build the new book
  books.push(book); // save it in our array
  res.status(201).json(book); // 201 = Created, send back the saved book
});
app.put("/api/books/:id", (req: Request, res: Response) => { // PUT /api/books/:id updates a book
  const id = Number(req.params.id); // which book to update
  const book = books.find((b) => b.id === id); // find it
  if (!book) { // nothing to update
    res.status(404).json({ error: "Book not found" }); // 404 = Not Found
    return; // stop here
  }
  Object.assign(book, req.body, { id: book.id }); // copy the new fields, but keep the same id
  res.json(book); // 200 OK with the updated book
});

app.delete("/api/books/:id", (req: Request, res: Response) => { // DELETE /api/books/:id removes a book
  const id = Number(req.params.id); // which book to delete
  const before = books.length; // count before deleting
  books = books.filter((b) => b.id !== id); // keep every book except that one
  if (books.length === before) { // nothing was removed, so the id didn't exist
    res.status(404).json({ error: "Book not found" }); // 404 = Not Found
    return; // stop here
  }
  res.status(204).end(); // 204 = No Content: success, empty body
});
app.listen(3000, () => { // open TCP port 3000 and wait for requests
  console.log("API on http://localhost:3000"); // print once the server is ready
});
```

---
[← step 6](06-post.md) · [index](README.md) · [step 8 →](08-react-setup.md)

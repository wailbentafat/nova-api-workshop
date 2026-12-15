# Step 6 — POST: create a book

Jump here any time: `git checkout step-06`

**Goal:** `POST /api/books` adds a book.

Under `const app = express();` add:

```ts
app.use(express.json()); // read the request body and JSON.parse it into req.body
```

Without it `req.body` is `undefined`.

Add the route:

```ts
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
```

**Test** (the address bar only sends GET, so use curl, Thunder Client or Postman):

```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"1984","author":"George Orwell","price":1300,"category":"fiction"}'
```

→ `{"id":5,"title":"1984",...}` with status 201. Send `-d '{}'` → status 400.

---
[← step 5](05-search-filter.md) · [index](README.md) · [step 7 →](07-put-delete.md)

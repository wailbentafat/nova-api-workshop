# Step 4 — One book by id, and 404

Jump here any time: `git checkout step-04`

**Goal:** `GET /api/books/2` returns one book, and a missing id returns **404**.

Add under the list route:

```ts
app.get("/api/books/:id", (req: Request, res: Response) => { // :id is a route parameter, /api/books/2 → "2"
  const id = Number(req.params.id); // params are strings, convert to a number
  const book = books.find((b) => b.id === id); // find the book with that id, or undefined
  if (!book) { // no book with that id
    res.status(404).json({ error: "Book not found" }); // 404 = Not Found
    return; // stop here so we don't send a second response
  }
  res.json(book); // 200 OK with the book as JSON
});
```

**Test:**

| URL | Expected |
| --- | -------- |
| http://localhost:3000/api/books/2 | "A Brief History of Time", status 200 |
| http://localhost:3000/api/books/99 | `{"error":"Book not found"}`, status 404 |

---
[← step 3](03-send-json.md) · [index](README.md) · [step 5 →](05-search-filter.md)

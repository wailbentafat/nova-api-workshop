# Step 5 — Search and category filter

Jump here any time: `git checkout step-05`

**Goal:** the server does the search and the category filter.

**Replace** the `GET /api/books` route from step 3 with:

```ts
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
```

- Everything after `?` in the URL is the **query string**: `?category=fiction&search=dune`.
- `req.query.search` could be missing, or even an array (`?search=a&search=b`), so we check `typeof ... === "string"`.
  TypeScript forces us to handle that.

**Test:**

| URL | Expected |
| --- | -------- |
| /api/books?category=fiction | Dune, The Alchemist |
| /api/books?search=code | Clean Code |
| /api/books?search=paulo | The Alchemist (search checks the author too) |

---
[← step 4](04-one-book.md) · [index](README.md) · [step 6 →](06-post.md)

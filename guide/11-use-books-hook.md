# Step 11 — The useBooks hook

Jump here any time: `git checkout step-11`

**Goal:** a hook that loads the books into React state and exposes add/delete.

Create `frontend/src/hooks/useBooks.ts`:

```ts
import { useCallback, useEffect, useState } from "react"; // React hooks we need
import { booksApi } from "../api/books"; // the endpoint functions
import type { Book, BookFilters, NewBook } from "../types/book"; // the shared types

export function useBooks({ search = "", category = "" }: BookFilters = {}) { // filters are optional
  const [books, setBooks] = useState<Book[]>([]); // the data
  const [loading, setLoading] = useState(true); // true while a request is running
  const [error, setError] = useState<string | null>(null); // error message, or null

  const load = useCallback(async () => { // fetch the list; recreated when filters change
    setLoading(true); // show "Loading..."
    setError(null); // clear the previous error
    try {
      setBooks(await booksApi.list({ search, category })); // GET and store the result
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong"); // keep the message for the page
    } finally {
      setLoading(false); // done, success or not
    }
  }, [search, category]); // new filters → new load function

  useEffect(() => { // run after the component appears...
    load(); // ...and load the books
  }, [load]); // run again every time load changes (filters changed)

  const addBook = async (book: NewBook) => { // called by the form
    await booksApi.create(book); // POST /api/books
    load(); // reload so we show what the server really saved
  };

  const deleteBook = async (id: number) => { // called by a card
    await booksApi.remove(id); // DELETE /api/books/:id
    setBooks((current) => current.filter((b) => b.id !== id)); // remove it from state, no reload needed
  };

  return { books, loading, error, addBook, deleteBook }; // what components can use
}
```

- Three pieces of state cover every request: **data**, **loading**, **error**.
- `useState<Book[]>([])` tells TypeScript the array will hold books, even though it starts empty.

---
[← step 10](10-books-api.md) · [index](README.md) · [step 12 →](12-book-card.md)

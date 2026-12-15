# Step 10 — One function per endpoint (api/books.ts)

Jump here any time: `git checkout step-10`

**Goal:** name every endpoint once, so components never write URLs.

Create `frontend/src/api/books.ts`:

```ts
import { request } from "./client"; // our fetch wrapper
import type { Book, BookFilters, NewBook } from "../types/book"; // the shared types

export const booksApi = { // one function per backend route
  list: ({ search = "", category = "" }: BookFilters = {}) => { // GET /api/books?search=&category=
    const params = new URLSearchParams(); // builds a safe query string
    if (search) params.set("search", search); // add ?search= only when typed
    if (category) params.set("category", category); // add &category= only when chosen
    return request<Book[]>(`/books?${params}`); // we expect an array of books
  },
  get: (id: number) => request<Book>(`/books/${id}`), // GET /api/books/3 → one book
  create: (book: NewBook) => request<Book>("/books", { method: "POST", body: book }), // POST → the saved book
  update: (id: number, changes: Partial<Book>) => request<Book>(`/books/${id}`, { method: "PUT", body: changes }), // PUT → the updated book
  remove: (id: number) => request<null>(`/books/${id}`, { method: "DELETE" }), // DELETE → 204, nothing back
};
```

| function | HTTP request |
| -------- | ------------ |
| `booksApi.list({ search, category })` | `GET /api/books?search=...&category=...` |
| `booksApi.get(3)` | `GET /api/books/3` |
| `booksApi.create(book)` | `POST /api/books` with the book as JSON |
| `booksApi.update(3, { price: 999 })` | `PUT /api/books/3` |
| `booksApi.remove(3)` | `DELETE /api/books/3` |

Try `booksApi.create({ title: "x" })` → TypeScript underlines it: `author`, `price` and `category` are missing.

---
[← step 9](09-api-client.md) · [index](README.md) · [step 11 →](11-use-books-hook.md)

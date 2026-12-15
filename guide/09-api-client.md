# Step 9 — Types and the fetch wrapper

Jump here any time: `git checkout step-09`

**Goal:** describe the data once, and send every request through one function.

Create `frontend/src/types/book.ts`:

```ts
export interface Book { // the same shape the server sends
  id: number; // unique id from the server
  title: string; // book title
  author: string; // author name
  price: number; // price in DA
  category: string; // fiction, science, technology...
  cover: string; // image URL
}

export type NewBook = Omit<Book, "id" | "cover">; // what the form sends: no id yet, no cover

export interface BookFilters { // what we can filter the list by
  search?: string; // text typed in the search box
  category?: string; // selected category, "" means all
}
```

- `Omit<Book, "id" | "cover">` = a Book without those fields. When you add a book you don't have an id yet.

Create `frontend/src/api/client.ts`:

```ts
const BASE_URL = "http://localhost:3000/api"; // the API address, change it only here

interface RequestOptions { // what a call can pass besides the path
  method?: "GET" | "POST" | "PUT" | "DELETE"; // HTTP method, GET by default
  body?: unknown; // any data to send, turned into JSON below
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> { // T = the type we expect back
  const response = await fetch(`${BASE_URL}${path}`, { // send the HTTP request
    method: options.method ?? "GET", // the method, or GET
    headers: { "Content-Type": "application/json" }, // tell the server our body is JSON
    body: options.body ? JSON.stringify(options.body) : undefined, // object → JSON text (HTTP sends text)
  });

  if (!response.ok) { // ok is true only for status 200–299
    const error = await response.json().catch(() => ({})); // try to read the server's error message
    throw new Error(error.error || `HTTP ${response.status}`); // throw so the caller can show it
  }

  if (response.status === 204) return null as T; // 204 has no body, nothing to parse
  return response.json() as Promise<T>; // JSON text → object, typed as T
}
```

- `request<T>` is **generic**: `request<Book[]>("/books")` returns `Promise<Book[]>`, so the editor knows what came back.
- TypeScript can't check what the server really sends; `as T` is our promise that it matches `Book`.

---
[← step 8](08-react-setup.md) · [index](README.md) · [step 10 →](10-books-api.md)

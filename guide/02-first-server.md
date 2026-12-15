# Step 2 — First server

Jump here any time: `git checkout step-02`

**Goal:** a server that answers one GET request.

Create `backend/server.ts`:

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
app.get("/", (_req: Request, res: Response) => { // GET / → run this function
  res.send("Bookstore API is running"); // send plain text back
});
app.listen(3000, () => { // open TCP port 3000 and wait for requests
  console.log("API on http://localhost:3000"); // print once the server is ready
});
```

- The `Book` interface describes our data: TypeScript now refuses a book without a `title` or with a text `price`.
- `_req` starts with `_` because we don't use it yet.

**Run:**

```bash
cd backend
npm start
```

**Test:** open http://localhost:3000 → `Bookstore API is running`. You just made an HTTP GET request.

---
[← step 1](01-backend-setup.md) · [index](README.md) · [step 3 →](03-send-json.md)

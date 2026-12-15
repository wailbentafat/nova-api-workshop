# Step 14 — Search and filter in React

Jump here any time: `git checkout step-14`

**Goal:** search and filter, done by the server, driven by React state.

Replace `frontend/src/App.tsx` with:

```tsx
import { useState } from "react"; // state for the filters
import { useBooks } from "./hooks/useBooks"; // our data hook
import { BookCard } from "./components/BookCard"; // one card per book
import { AddBookForm } from "./components/AddBookForm"; // the add form

export default function App() {
  const [search, setSearch] = useState(""); // text in the search box
  const [category, setCategory] = useState(""); // "" means all categories
  const { books, loading, error, addBook, deleteBook } = useBooks({ search, category }); // filters → new GET

  return (
    <main>
      <h1>Bookstore</h1>

      <div className="filters">
        <input placeholder="Search books..." value={search} onChange={(e) => setSearch(e.target.value)} /> {/* each key → new request */}
        <select value={category} onChange={(e) => setCategory(e.target.value)}> {/* change → new request */}
          <option value="">All</option>
          <option value="fiction">Fiction</option>
          <option value="science">Science</option>
          <option value="technology">Technology</option>
        </select>
      </div>

      <AddBookForm onAdd={addBook} /> {/* the form calls addBook → POST */}

      {loading && <p>Loading...</p>} {/* while the request runs */}
      {error && <p className="error">{error}</p>} {/* if the request failed */}

      <div className="grid">
        {books.map((book) => ( // one card per book
          <BookCard key={book.id} book={book} onDelete={deleteBook} /> // key lets React track each card
        ))}
      </div>
    </main>
  );
}
```

**Test:** type "dune" → Network shows `GET /api/books?search=dune`. The server filters (step 5), React only displays.

## Done 🎉

```
React component → useBooks hook → booksApi → client.ts → fetch
  → HTTP over TCP → Express route → JSON response → setState → render
```

**Challenge:** add `GET /api/categories` to the backend that returns the unique categories,
then load the `<select>` options from it instead of hardcoding them.

---
[← step 13](13-add-book-form.md) · [index](README.md)

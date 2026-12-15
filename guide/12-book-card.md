# Step 12 — BookCard and the first page

Jump here any time: `git checkout step-12`

**Goal:** the page shows the books that come from the API.

Delete `src/App.css` and the `src/assets/` folder (Vite's demo files).

Create `frontend/src/components/BookCard.tsx`:

```tsx
import type { Book } from "../types/book"; // the Book type

interface BookCardProps { // the props this component receives
  book: Book; // the book to draw
  onDelete: (id: number) => void; // function to call when Delete is clicked
}

export function BookCard({ book, onDelete }: BookCardProps) { // only draws, never calls the API
  return (
    <div className="card">
      {book.cover && <img src={book.cover} alt={book.title} />} {/* image only if there is a cover */}
      <h3>{book.title}</h3> {/* title */}
      <p>{book.author}</p> {/* author */}
      <strong>{book.price} DA</strong> {/* price */}
      <button onClick={() => onDelete(book.id)}>Delete</button> {/* tell the parent which book */}
    </div>
  );
}
```

Replace `frontend/src/index.css` with:

```css
body { font-family: system-ui, sans-serif; margin: 2rem; } /* page font and spacing */
.filters, form { display: flex; gap: .5rem; flex-wrap: wrap; margin: 1rem 0; } /* inputs in a row */
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1rem; } /* card grid */
.card { border: 1px solid #ddd; border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: .25rem; } /* one card */
.card img { width: 100%; height: 200px; object-fit: cover; } /* same size covers */
.error { color: crimson; } /* error message in red */
```

Replace `frontend/src/App.tsx` with:

```tsx
import { useBooks } from "./hooks/useBooks"; // our data hook
import { BookCard } from "./components/BookCard"; // one card per book

export default function App() {
  const { books, loading, error, deleteBook } = useBooks(); // everything comes from the hook

  return (
    <main>
      <h1>Bookstore</h1>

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

**Test:** with both servers running, http://localhost:5173 shows 4 cards.
Click **Delete** → Network shows `DELETE /api/books/1` → `204`, the card disappears. Refresh → still gone. Restart the backend → back.

---
[← step 11](11-use-books-hook.md) · [index](README.md) · [step 13 →](13-add-book-form.md)

# Step 13 — AddBookForm

Jump here any time: `git checkout step-13`

**Goal:** add a book from the page.

Create `frontend/src/components/AddBookForm.tsx`:

```tsx
import { useState } from "react"; // state for the inputs
import type { ChangeEvent, FormEvent } from "react"; // event types
import type { NewBook } from "../types/book"; // what we send to the API

interface FormState { title: string; author: string; price: string; category: string } // inputs always hold strings

const empty: FormState = { title: "", author: "", price: "", category: "fiction" }; // the blank form

interface AddBookFormProps { // the props this component receives
  onAdd: (book: NewBook) => Promise<void>; // function that saves the book
}

export function AddBookForm({ onAdd }: AddBookFormProps) {
  const [form, setForm] = useState<FormState>(empty); // one object for every field

  const update = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => // runs on every keystroke
    setForm({ ...form, [e.target.name]: e.target.value }); // update the field whose name matches

  const submit = async (e: FormEvent<HTMLFormElement>) => { // runs when the form is submitted
    e.preventDefault(); // stop the browser from reloading the page
    await onAdd({ ...form, price: Number(form.price) }); // the API wants a number, not "1300"
    setForm(empty); // clear the form
  };

  return (
    <form onSubmit={submit}>
      <input name="title" placeholder="Title" value={form.title} onChange={update} required />
      <input name="author" placeholder="Author" value={form.author} onChange={update} required />
      <input name="price" type="number" placeholder="Price" value={form.price} onChange={update} required />
      <select name="category" value={form.category} onChange={update}>
        <option value="fiction">Fiction</option>
        <option value="science">Science</option>
        <option value="technology">Technology</option>
      </select>
      <button>Add book</button> {/* a button inside a form submits it */}
    </form>
  );
}
```

- Inputs always give **strings**, so `FormState.price` is a `string`; `Number(form.price)` turns it into the number `NewBook` needs.
  Remove `Number(...)` and TypeScript shows an error before you even run it.

Replace `frontend/src/App.tsx` with:

```tsx
import { useBooks } from "./hooks/useBooks"; // our data hook
import { BookCard } from "./components/BookCard"; // one card per book
import { AddBookForm } from "./components/AddBookForm"; // the add form

export default function App() {
  const { books, loading, error, addBook, deleteBook } = useBooks(); // addBook is new here

  return (
    <main>
      <h1>Bookstore</h1>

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

**Test:** fill the form → Network shows `POST /api/books` → `201`, then `GET /api/books` → the new card appears.
Click the POST request → **Payload** shows the JSON you sent.

---
[← step 12](12-book-card.md) · [index](README.md) · [step 14 →](14-search-and-filter-ui.md)

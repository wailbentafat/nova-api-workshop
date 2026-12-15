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

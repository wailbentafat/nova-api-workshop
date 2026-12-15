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

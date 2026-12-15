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

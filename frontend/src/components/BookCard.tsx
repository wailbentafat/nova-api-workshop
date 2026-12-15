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

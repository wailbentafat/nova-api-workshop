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

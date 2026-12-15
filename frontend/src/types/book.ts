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

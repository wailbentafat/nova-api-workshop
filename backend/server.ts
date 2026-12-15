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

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

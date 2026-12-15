import { useState } from "react";

export function BookSearch() {
  const [bookIsbn, setBookIsbn] = useState("");
  const url = `https://openlibrary.org/api/books?bibkeys=ISBN:${bookIsbn}&format=json&jscmd=data`;

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setBookIsbn(e.target.value);
  }
  async function searchBook(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const response = await fetch(url);
    const result = await response.json();
    console.log(result);
    setBookIsbn("");
  }
  return (
    <form onSubmit={searchBook}>
      <input value={bookIsbn} onChange={handleInputChange} />
      <button>Look for book</button>
    </form>
  );
}

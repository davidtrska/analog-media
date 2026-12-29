import { useState } from "react";

export function BookSearch() {
  const [bookIsbn, setBookIsbn] = useState("");
  const url = `https://openlibrary.org/api/books?bibkeys=ISBN:${bookIsbn}&format=json&jscmd=data`;

  const [books, setBooks] = useState([ {
      title: "Harry Potter",
      author: "J.K. Rowling",
      status: "owned",
      id: 1,
    },
    {
      title: "Narnia",
      author: "C.S. Lewis",
      status: "reading",
      id: 2,
    }])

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
    <>
      <form onSubmit={searchBook}>
        <input value={bookIsbn} onChange={handleInputChange} />
        <button>Look for book</button>
      </form>

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title}
            <p>{book.author}</p>
            <p>{book.status}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

import { useState } from "react";

export function BookSearch() {
  const [bookIsbn, setBookIsbn] = useState("");
  const url = `https://openlibrary.org/api/books?bibkeys=ISBN:${bookIsbn}&format=json&jscmd=data`;

  const [books, setBooks] = useState([
    {
      title: "Harry Potter",
      author: "J.K. Rowling",
      status: "owned",
      id: "1",
    },
    {
      title: "Narnia",
      author: "C.S. Lewis",
      status: "reading",
      id: "2",
    },
  ]);

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setBookIsbn(e.target.value);
  }

  function deleteBook(id: string) {
    setBooks(books.filter((book) => book.id !== id));
  }
  async function searchBook(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const response = await fetch(url);
    const result = await response.json();
    const newBook = {
      title: result?.["ISBN:" + bookIsbn]?.title,
      author: result?.["ISBN:" + bookIsbn]?.authors[0].name,
      status: "owned",
      id: bookIsbn,
    };
    setBooks([...books, newBook]);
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
            <button onClick={() => deleteBook(book.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

import { useState, useEffect } from "react";
type Book = {
  title: string;
  author: string;
  status: string;
  id: string;
};

const sampleBooks: Book[] = [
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
];

export function BookSearch() {
  const [bookIsbn, setBookIsbn] = useState("");
  const url = `https://openlibrary.org/api/books?bibkeys=ISBN:${bookIsbn}&format=json&jscmd=data`;
  const [searchTitle, setSearchTitle] = useState("");

  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem("books");
    return saved ? JSON.parse(saved) : sampleBooks;
  });

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setBookIsbn(e.target.value);
  }

  function deleteBook(id: string) {
    setBooks(books.filter((book) => book.id !== id));
  }

  function changeStatus(id: string, status: string) {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, status: status } : book,
      ),
    );
  }
  async function searchBook(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const response = await fetch(url);
    const result = await response.json();
    const foundBook = result["ISBN:" + bookIsbn];
    if (!foundBook) return;
    const newBook = {
      title: foundBook.title,
      author: foundBook.authors?.[0]?.name ?? "Unknown",
      status: "owned",
      id: bookIsbn,
    };

    setBooks([...books, newBook]);
    setBookIsbn("");
  }

  const visibleBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTitle.toLowerCase()),
  );

  return (
    <>
      <form onSubmit={searchBook}>
        <input value={bookIsbn} onChange={handleInputChange} />
        <button>Look for book</button>
      </form>

      <input
        type="text"
        placeholder="Search my books"
        value={searchTitle}
        onChange={(e) => setSearchTitle(e.target.value)}
      />

      <ul>
        {visibleBooks.map((book) => (
          <li key={book.id}>
            {book.title}
            <p>{book.author}</p>
            <select
              value={book.status}
              onChange={(e) => changeStatus(book.id, e.target.value)}
            >
              <option value="owned">Owned</option>
              <option value="reading">Reading</option>
              <option value="finished">Finished</option>
            </select>
            <button onClick={() => deleteBook(book.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

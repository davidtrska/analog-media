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
  const [message, setMessage] = useState("");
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
    setMessage("");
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
    // The same ISBN can have dashes or not, so remove them.
    const isbn = bookIsbn.replace(/[^0-9Xx]/g, "");
    if (!isbn) {
      setMessage("Enter an ISBN.");
      return;
    }
    if (books.some((book) => book.id.replaceAll("-", "") === isbn)) {
      setMessage("This book is already in your list.");
      return;
    }

    const url = `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`;
    const response = await fetch(url);
    const result = await response.json();
    const foundBook = result["ISBN:" + isbn];
    if (!foundBook) {
      setMessage("No book found for this ISBN.");
      return;
    }
    const newBook = {
      title: foundBook.title,
      author: foundBook.authors?.[0]?.name ?? "Unknown",
      status: "owned",
      id: isbn,
    };

    // Check again: a double click can start two searches at the same time.
    setBooks((current) =>
      current.some((book) => book.id === isbn)
        ? current
        : [...current, newBook],
    );
    setBookIsbn("");
  }

  const visibleBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTitle.toLowerCase()),
  );

  return (
    <main>
      <h1>Analog media</h1>

      <form onSubmit={searchBook}>
        <input
          placeholder="Add by ISBN"
          value={bookIsbn}
          onChange={handleInputChange}
        />
        <button>Add book</button>
      </form>
      <p className="message" role="status">
        {message}
      </p>

      <input
        type="text"
        placeholder="Search my books"
        value={searchTitle}
        onChange={(e) => setSearchTitle(e.target.value)}
      />

      <ul>
        {visibleBooks.map((book) => (
          <li key={book.id}>
            <h2>{book.title}</h2>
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
    </main>
  );
}

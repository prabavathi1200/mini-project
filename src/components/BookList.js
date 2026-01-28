import React, { useState, useEffect } from "react";
import booksData from "../data/books";
import Search from "./Search";

function BookList({ user }) {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const storedBooks = JSON.parse(localStorage.getItem("books"));
    setBooks(storedBooks || booksData);
  }, []);

  const updateBooks = (updatedBooks) => {
    setBooks(updatedBooks);
    localStorage.setItem("books", JSON.stringify(updatedBooks));
  };

  const borrowBook = (id) => {
    const updated = books.map(book =>
      book.id === id ? { ...book, available: false } : book
    );
    updateBooks(updated);
  };

  const returnBook = (id) => {
    const updated = books.map(book =>
      book.id === id ? { ...book, available: true } : book
    );
    updateBooks(updated);
  };

  return (
    <div>
      <Search setSearch={setSearch} />

      {books
        .filter(book =>
          book.title.toLowerCase().includes(search.toLowerCase())
        )
        .map(book => (
          <div key={book.id} className="book">
            <b>{book.title}</b> – {book.author}
            <br />

            {book.available ? (
              <button onClick={() => borrowBook(book.id)}>
                Borrow
              </button>
            ) : (
              <button onClick={() => returnBook(book.id)}>
                Return
              </button>
            )}
          </div>
        ))}
    </div>
  );
}

export default BookList;
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Book from "./book";
import Snavbar from "./Snavbar";

const List = () => {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      category: "Self Help",
      price: 499,
      stock: 20,
      image: "https://covers.openlibrary.org/b/id/10523338-L.jpg",
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      category: "Novel",
      price: 399,
      stock: 15,
      image: "https://covers.openlibrary.org/b/id/8231856-L.jpg",
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      category: "Finance",
      price: 599,
      stock: 12,
      image: "https://covers.openlibrary.org/b/id/240726-L.jpg",
    },
  ]);

  const [search, setSearch] = useState("");

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Snavbar />

      <div className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2>My Book Collection</h2>

          <Link
            to="/seller/addbook"
            className="btn btn-dark"
          >
            + Add Book
          </Link>

        </div>

        <div className="mb-4">

          <input
            type="text"
            className="form-control"
            placeholder="Search by Title, Author or Category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <div className="row">

          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <Book
                key={book.id}
                book={book}
                onDelete={deleteBook}
              />
            ))
          ) : (
            <div className="text-center mt-5">
              <h4>No Books Found</h4>
            </div>
          )}

        </div>

      </div>
    </>
  );
};

export default List;
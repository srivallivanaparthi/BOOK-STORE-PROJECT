import React, { useState } from "react";
import { Link } from "react-router-dom";
import Snavbar from "./Snavbar";

const MyProducts = () => {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      category: "Self Help",
      price: 499,
      stock: 20,
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      category: "Novel",
      price: 399,
      stock: 15,
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      category: "Finance",
      price: 599,
      stock: 10,
    },
  ]);

  const deleteBook = (id) => {
    if (window.confirm("Delete this book?")) {
      setBooks(books.filter((book) => book.id !== id));
    }
  };

  return (
    <>
      <Snavbar />

      <div className="container mt-5">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2>My Products</h2>

          <Link
            to="/seller/addbook"
            className="btn btn-success"
          >
            + Add Book
          </Link>

        </div>

        <table className="table table-bordered table-hover shadow">

          <thead className="table-dark">

            <tr>
              <th>ID</th>
              <th>Book</th>
              <th>Author</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {books.map((book) => (

              <tr key={book.id}>

                <td>{book.id}</td>

                <td>{book.title}</td>

                <td>{book.author}</td>

                <td>{book.category}</td>

                <td>₹{book.price}</td>

                <td>{book.stock}</td>

                <td>

                  <button className="btn btn-warning btn-sm me-2">
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteBook(book.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </>
  );
};

export default MyProducts;
import React from "react";
import "./List.css";

const Book = ({ book, onDelete }) => {
  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="book-card">

        <img
          src={
            book.image ||
            "https://via.placeholder.com/300x400?text=Book+Image"
          }
          alt={book.title}
          className="book-image"
        />

        <div className="book-body">

          <h4>{book.title}</h4>

          <p>
            <strong>Author:</strong> {book.author}
          </p>

          <p>
            <strong>Category:</strong> {book.category}
          </p>

          <p>
            <strong>Price:</strong> ₹{book.price}
          </p>

          <p>
            <strong>Stock:</strong> {book.stock}
          </p>

          <div className="d-flex justify-content-between mt-3">

            <button className="btn btn-warning">
              Edit
            </button>

            <button
              className="btn btn-danger"
              onClick={() => onDelete(book.id)}
            >
              Delete
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Book;
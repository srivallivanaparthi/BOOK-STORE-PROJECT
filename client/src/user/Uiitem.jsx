import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

const Uitem = () => {
  const { id } = useParams();

  const books = [
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      category: "Self Help",
      price: 499,
      rating: 4.8,
      stock: 20,
      description:
        "Atomic Habits teaches practical strategies to build good habits, break bad ones, and achieve remarkable results through small daily improvements.",
      image: "https://covers.openlibrary.org/b/id/10523338-L.jpg",
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      category: "Novel",
      price: 399,
      rating: 4.7,
      stock: 15,
      description:
        "A bestselling novel about following your dreams and discovering your personal legend.",
      image: "https://covers.openlibrary.org/b/id/8231856-L.jpg",
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      category: "Finance",
      price: 599,
      rating: 4.9,
      stock: 12,
      description:
        "Learn financial literacy, investing, and wealth-building through practical life lessons.",
      image: "https://covers.openlibrary.org/b/id/240726-L.jpg",
    },
  ];

  const book = books.find((b) => b.id === Number(id));

  const [quantity, setQuantity] = useState(1);

  if (!book) {
    return (
      <div className="container mt-5 text-center">
        <h2>Book Not Found</h2>

        <Link to="/products" className="btn btn-dark mt-3">
          Back to Products
        </Link>
      </div>
    );
  }

  const increase = () => {
    if (quantity < book.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="container py-5">

      <div className="row">

        <div className="col-md-5">

          <img
            src={book.image}
            alt={book.title}
            className="img-fluid rounded shadow"
          />

        </div>

        <div className="col-md-7">

          <h2>{book.title}</h2>

          <h5 className="text-muted">
            {book.author}
          </h5>

          <span className="badge bg-secondary mt-2">
            {book.category}
          </span>

          <h3 className="text-success mt-3">
            ₹{book.price}
          </h3>

          <h5 className="mt-3">
            ⭐ {book.rating} / 5
          </h5>

          <p className="mt-4">
            {book.description}
          </p>

          <h6>
            Available Stock : {book.stock}
          </h6>

          <div className="d-flex align-items-center mt-4">

            <button
              className="btn btn-outline-dark"
              onClick={decrease}
            >
              -
            </button>

            <input
              type="text"
              className="form-control mx-2 text-center"
              value={quantity}
              readOnly
              style={{ width: "70px" }}
            />

            <button
              className="btn btn-outline-dark"
              onClick={increase}
            >
              +
            </button>

          </div>

          <div className="mt-4">

            <button
              className="btn btn-dark me-3"
              onClick={() => alert("Book Added to Cart")}
            >
              Add to Cart
            </button>

            <button
              className="btn btn-success"
              onClick={() => alert("Proceed to Checkout")}
            >
              Buy Now
            </button>

          </div>

          <div className="mt-4">

            <Link
              to="/products"
              className="btn btn-outline-secondary"
            >
              Back to Products
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Uitem;
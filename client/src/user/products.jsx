import React, { useState } from "react";
import { Link } from "react-router-dom";

const Products = () => {
  const booksData = [
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      category: "Self Help",
      price: 499,
      image: "https://covers.openlibrary.org/b/id/10523338-L.jpg",
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      category: "Novel",
      price: 399,
      image: "https://covers.openlibrary.org/b/id/8231856-L.jpg",
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      category: "Finance",
      price: 599,
      image: "https://covers.openlibrary.org/b/id/240726-L.jpg",
    },
    {
      id: 4,
      title: "Clean Code",
      author: "Robert C. Martin",
      category: "Programming",
      price: 799,
      image: "https://covers.openlibrary.org/b/id/9610926-L.jpg",
    },
    {
      id: 5,
      title: "Think and Grow Rich",
      author: "Napoleon Hill",
      category: "Motivation",
      price: 450,
      image: "https://covers.openlibrary.org/b/id/8226191-L.jpg",
    },
    {
      id: 6,
      title: "Deep Work",
      author: "Cal Newport",
      category: "Productivity",
      price: 550,
      image: "https://covers.openlibrary.org/b/id/8370226-L.jpg",
    },
  ];

  const [books] = useState(booksData);
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-5">

      <h2 className="text-center mb-4">
        Available Books
      </h2>

      <div className="row mb-4">

        <div className="col-md-6 mx-auto">

          <input
            type="text"
            className="form-control"
            placeholder="Search by Title, Author or Category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>

      <div className="row">

        {filteredBooks.map((book) => (

          <div className="col-lg-4 col-md-6 mb-4" key={book.id}>

            <div className="card shadow h-100">

              <img
                src={book.image}
                className="card-img-top"
                alt={book.title}
                style={{
                  height: "320px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body text-center">

                <h5>{book.title}</h5>

                <p className="text-muted">
                  {book.author}
                </p>

                <span className="badge bg-secondary mb-2">
                  {book.category}
                </span>

                <h4 className="text-success mt-2">
                  ₹{book.price}
                </h4>

                <div className="mt-3 d-flex justify-content-center gap-2">

                  <Link
                    to={`/book/${book.id}`}
                    className="btn btn-outline-dark"
                  >
                    View
                  </Link>

                  <button
                    className="btn btn-dark"
                    onClick={() =>
                      alert(`${book.title} added to cart`)
                    }
                  >
                    Add Cart
                  </button>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Products;
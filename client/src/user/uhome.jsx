import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const Uhome = () => {
  const featuredBooks = [
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      price: "₹499",
      image: "https://covers.openlibrary.org/b/id/10523338-L.jpg",
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      price: "₹399",
      image: "https://covers.openlibrary.org/b/id/8231856-L.jpg",
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      price: "₹599",
      image: "https://covers.openlibrary.org/b/id/240726-L.jpg",
    },
    {
      id: 4,
      title: "Think and Grow Rich",
      author: "Napoleon Hill",
      price: "₹450",
      image: "https://covers.openlibrary.org/b/id/8226191-L.jpg",
    },
  ];

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
        <div className="container">

          <Link className="navbar-brand fw-bold fs-4" to="/user/home">
            📚 BookStore
          </Link>

          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#navbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbar">

            <ul className="navbar-nav ms-auto">

              <li className="nav-item">
                <Link className="nav-link" to="/user/home">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/products">
                  Books
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/myorders">
                  My Orders
                </Link>
              </li>

              <li className="nav-item">
                <Link className="btn btn-danger ms-2" to="/">
                  Logout
                </Link>
              </li>

            </ul>

          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <div className="container py-5">

        <div className="row align-items-center">

          <div className="col-md-6">

            <h1 className="display-4 fw-bold">
              Welcome to BookStore
            </h1>

            <p className="lead mt-3">
              Explore thousands of books across different genres and
              discover your next favorite read.
            </p>

            <Link
              to="/products"
              className="btn btn-dark btn-lg mt-3"
            >
              Shop Now
            </Link>

          </div>

          <div className="col-md-6 text-center">

            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800"
              alt="Books"
              className="img-fluid rounded shadow"
            />

          </div>

        </div>

      </div>

      {/* Categories */}

      <div className="container mb-5">

        <h2 className="text-center mb-4">
          Categories
        </h2>

        <div className="row text-center">

          <div className="col-md-3 mb-3">
            <div className="card p-4 shadow">
              Fiction
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card p-4 shadow">
              Programming
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card p-4 shadow">
              Self Help
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card p-4 shadow">
              Finance
            </div>
          </div>

        </div>

      </div>

      {/* Featured Books */}

      <div className="container mb-5">

        <h2 className="text-center mb-4">
          Featured Books
        </h2>

        <div className="row">

          {featuredBooks.map((book) => (

            <div className="col-lg-3 col-md-6 mb-4" key={book.id}>

              <div className="card shadow h-100">

                <img
                  src={book.image}
                  alt={book.title}
                  className="card-img-top"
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

                  <h4 className="text-success">
                    {book.price}
                  </h4>

                  <Link
                    to="/products"
                    className="btn btn-dark mt-2"
                  >
                    View Book
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      <Footer />
    </>
  );
};

export default Uhome;
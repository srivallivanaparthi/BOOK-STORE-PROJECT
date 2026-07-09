import React from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";

const Home = () => {

  const books = [
    {
      id: 1,
      title: "Atomic Habits",
      price: "₹499",
      image: "https://covers.openlibrary.org/b/id/10523338-L.jpg",
    },
    {
      id: 2,
      title: "Rich Dad Poor Dad",
      price: "₹550",
      image: "https://covers.openlibrary.org/b/id/240726-L.jpg",
    },
    {
      id: 3,
      title: "The Alchemist",
      price: "₹450",
      image: "https://covers.openlibrary.org/b/id/8231856-L.jpg",
    },
  ];

  return (
    <>

      {/* Navbar */}

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

        <div className="container">

          <Link className="navbar-brand fw-bold fs-3" to="/">
            📚 BookStore
          </Link>

          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#navbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="navbar"
          >

            <ul className="navbar-nav ms-auto">

              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/products">
                  Books
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/login">
                  User
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/seller/login">
                  Seller
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/admin/login">
                  Admin
                </Link>
              </li>

            </ul>

          </div>

        </div>

      </nav>

      {/* Hero */}

      <section className="container py-5">

        <div className="row align-items-center">

          <div className="col-md-6">

            <h1 className="display-4 fw-bold">
              Welcome to BookStore
            </h1>

            <p className="lead mt-3">
              Discover thousands of books from bestselling authors.
              Buy your favourite books at the best prices.
            </p>

            <Link
              to="/products"
              className="btn btn-dark btn-lg mt-3"
            >
              Explore Books
            </Link>

          </div>

          <div className="col-md-6 text-center">

            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800"
              className="img-fluid rounded shadow"
              alt="Books"
            />

          </div>

        </div>

      </section>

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
              Self Help
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="card p-4 shadow">
              Programming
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

          {books.map((book) => (

            <div
              className="col-md-4 mb-4"
              key={book.id}
            >

              <div className="card shadow h-100">

                <img
                  src={book.image}
                  className="card-img-top"
                  style={{ height: "320px", objectFit: "cover" }}
                  alt={book.title}
                />

                <div className="card-body text-center">

                  <h5>{book.title}</h5>

                  <h4 className="text-success">
                    {book.price}
                  </h4>

                  <button className="btn btn-dark mt-2">
                    View Details
                  </button>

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

export default Home;
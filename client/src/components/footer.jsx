import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white mt-5 pt-5 pb-3">
      <div className="container">

        <div className="row">

          <div className="col-md-4">
            <h3 className="mb-3">📚 BookStore</h3>
            <p>
              Discover thousands of books from different genres.
              Read, Learn and Grow with BookStore.
            </p>
          </div>

          <div className="col-md-4">
            <h4 className="mb-3">Quick Links</h4>

            <ul className="list-unstyled">

              <li>
                <a href="/" className="text-white text-decoration-none">
                  Home
                </a>
              </li>

              <li>
                <a href="/products" className="text-white text-decoration-none">
                  Books
                </a>
              </li>

              <li>
                <a href="/login" className="text-white text-decoration-none">
                  Login
                </a>
              </li>

              <li>
                <a href="/signup" className="text-white text-decoration-none">
                  Register
                </a>
              </li>

            </ul>
          </div>

          <div className="col-md-4">

            <h4 className="mb-3">Contact</h4>

            <p>Email : bookstore@gmail.com</p>

            <p>Phone : +91 9876543210</p>

            <p>Location : Hyderabad, India</p>

          </div>

        </div>

        <hr />

        <div className="text-center">
          © 2026 BookStore | MERN Stack Project | All Rights Reserved
        </div>

      </div>
    </footer>
  );
};

export default Footer;
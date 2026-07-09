import React from "react";
import { Link, useLocation } from "react-router-dom";

const Anavbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-4" to="/admin/home">
          📚 BookStore Admin
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#adminNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="adminNavbar">

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item mx-2">
              <Link
                to="/admin/home"
                className={`nav-link ${
                  location.pathname === "/admin/home" ? "active fw-bold" : ""
                }`}
              >
                Dashboard
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link
                to="/admin/items"
                className={`nav-link ${
                  location.pathname === "/admin/items" ? "active fw-bold" : ""
                }`}
              >
                Books
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link
                to="/admin/users"
                className={`nav-link ${
                  location.pathname === "/admin/users" ? "active fw-bold" : ""
                }`}
              >
                Users
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link
                to="/admin/sellers"
                className={`nav-link ${
                  location.pathname === "/admin/sellers"
                    ? "active fw-bold"
                    : ""
                }`}
              >
                Sellers
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link
                to="/"
                className="btn btn-danger px-3"
              >
                Logout
              </Link>
            </li>

          </ul>

        </div>

      </div>
    </nav>
  );
};

export default Anavbar;
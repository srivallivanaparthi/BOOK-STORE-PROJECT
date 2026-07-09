import React from "react";
import { Link, useLocation } from "react-router-dom";

const Snavbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "nav-link active fw-bold text-warning" : "nav-link text-white";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-4" to="/seller/home">
          📚 BookStore Seller
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#sellerNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar */}
        <div className="collapse navbar-collapse" id="sellerNavbar">

          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item">
              <Link to="/seller/home" className={isActive("/seller/home")}>
                Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/seller/addbook" className={isActive("/seller/addbook")}>
                Add Book
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/seller/products" className={isActive("/seller/products")}>
                My Products
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/seller/orders" className={isActive("/seller/orders")}>
                Orders
              </Link>
            </li>

            <li className="nav-item ms-3">
              <Link to="/" className="btn btn-danger">
                Logout
              </Link>
            </li>

          </ul>

        </div>

      </div>
    </nav>
  );
};

export default Snavbar;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Slogin = () => {
  const navigate = useNavigate();

  const [seller, setSeller] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setSeller({
      ...seller,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Backend API
      // const res = await axios.post(
      //   "http://localhost:5000/api/seller/login",
      //   seller
      // );

      console.log(seller);

      alert("Seller Login Successful!");

      navigate("/seller/home");
    } catch (error) {
      console.log(error);
      alert("Invalid Email or Password");
    }
  };

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "#f8f5f0",
      }}
    >
      <div
        className="card shadow p-4"
        style={{
          width: "420px",
          borderRadius: "15px",
        }}
      >
        <h2 className="text-center mb-4 text-dark">
          📚 Seller Login
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label fw-bold">
              Email
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              name="email"
              value={seller.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">
              Password
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              name="password"
              value={seller.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100"
          >
            Login
          </button>

        </form>

        <div className="text-center mt-4">

          <p>
            Don't have a Seller Account?
          </p>

          <Link
            to="/seller/signup"
            className="btn btn-outline-dark"
          >
            Register Here
          </Link>

        </div>

        <div className="text-center mt-3">

          <Link to="/">
            ⬅ Back to Home
          </Link>

        </div>

      </div>
    </div>
  );
};

export default Slogin;
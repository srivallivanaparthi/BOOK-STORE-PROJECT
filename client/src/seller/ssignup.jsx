import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Ssignup = () => {
  const navigate = useNavigate();

  const [seller, setSeller] = useState({
    name: "",
    email: "",
    phone: "",
    shopName: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setSeller({
      ...seller,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (seller.password !== seller.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      // Backend API
      // await axios.post("http://localhost:5000/api/seller/signup", seller);

      console.log(seller);

      alert("Seller Registered Successfully!");

      navigate("/seller/login");
    } catch (error) {
      console.log(error);
      alert("Registration Failed");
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
          width: "550px",
          borderRadius: "15px",
        }}
      >
        <h2 className="text-center mb-4">
          📚 Seller Registration
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Full Name</label>

            <input
              type="text"
              className="form-control"
              name="name"
              value={seller.name}
              onChange={handleChange}
              placeholder="Enter Full Name"
              required
            />
          </div>

          <div className="row">

            <div className="col-md-6 mb-3">

              <label className="form-label">Email</label>

              <input
                type="email"
                className="form-control"
                name="email"
                value={seller.email}
                onChange={handleChange}
                placeholder="Enter Email"
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <label className="form-label">Phone</label>

              <input
                type="text"
                className="form-control"
                name="phone"
                value={seller.phone}
                onChange={handleChange}
                placeholder="Enter Phone Number"
                required
              />

            </div>

          </div>

          <div className="mb-3">

            <label className="form-label">
              Shop Name
            </label>

            <input
              type="text"
              className="form-control"
              name="shopName"
              value={seller.shopName}
              onChange={handleChange}
              placeholder="Enter Shop Name"
              required
            />

          </div>

          <div className="mb-3">

            <label className="form-label">
              Address
            </label>

            <textarea
              rows="3"
              className="form-control"
              name="address"
              value={seller.address}
              onChange={handleChange}
              placeholder="Enter Address"
              required
            />

          </div>

          <div className="row">

            <div className="col-md-6 mb-3">

              <label className="form-label">
                Password
              </label>

              <input
                type="password"
                className="form-control"
                name="password"
                value={seller.password}
                onChange={handleChange}
                placeholder="Enter Password"
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <label className="form-label">
                Confirm Password
              </label>

              <input
                type="password"
                className="form-control"
                name="confirmPassword"
                value={seller.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                required
              />

            </div>

          </div>

          <button
            type="submit"
            className="btn btn-dark w-100 mt-3"
          >
            Register
          </button>

        </form>

        <div className="text-center mt-4">

          <p>
            Already have an account?
          </p>

          <Link
            to="/seller/login"
            className="btn btn-outline-dark"
          >
            Login Here
          </Link>

        </div>

      </div>
    </div>
  );
};

export default Ssignup;
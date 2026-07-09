import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Asignup = () => {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setAdmin({
      ...admin,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (admin.password !== admin.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      // Backend API
      // await axios.post("http://localhost:5000/api/admin/signup", admin);

      console.log(admin);

      alert("Admin Registered Successfully!");

      navigate("/admin/login");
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
          width: "500px",
          borderRadius: "15px",
        }}
      >
        <h2 className="text-center mb-4 text-dark">
          📚 Admin Registration
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label fw-bold">
              Full Name
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter Full Name"
              name="name"
              value={admin.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              Email
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              name="email"
              value={admin.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              Phone Number
            </label>

            <input
              type="tel"
              className="form-control"
              placeholder="Enter Phone Number"
              name="phone"
              value={admin.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              Password
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              name="password"
              value={admin.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              Confirm Password
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Confirm Password"
              name="confirmPassword"
              value={admin.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100"
          >
            Register
          </button>

        </form>

        <div className="text-center mt-4">

          <p>
            Already have an account?
          </p>

          <Link
            to="/admin/login"
            className="btn btn-outline-dark"
          >
            Login Here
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

export default Asignup;
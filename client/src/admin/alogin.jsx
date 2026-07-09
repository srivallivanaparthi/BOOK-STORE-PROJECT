import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Alogin = () => {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setAdmin({
      ...admin,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Replace with your backend API
      // const res = await axios.post("http://localhost:5000/api/admin/login", admin);

      console.log(admin);

      alert("Admin Login Successful!");

      navigate("/admin/home");
    } catch (err) {
      alert("Invalid Email or Password");
      console.log(err);
    }
  };

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "#f8f5f0" }}
    >
      <div
        className="card shadow p-4"
        style={{ width: "420px", borderRadius: "15px" }}
      >
        <h2 className="text-center mb-4 text-dark">
          📚 Admin Login
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label fw-bold">
              Email
            </label>

            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="Enter Email"
              value={admin.email}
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
              name="password"
              placeholder="Enter Password"
              value={admin.password}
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

        <div className="text-center mt-3">

          <p>
            Don't have an account?
          </p>

          <Link
            to="/admin/signup"
            className="btn btn-outline-dark"
          >
            Create Admin Account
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

export default Alogin;
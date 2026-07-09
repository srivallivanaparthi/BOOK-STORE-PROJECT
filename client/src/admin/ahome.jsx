import React from "react";
import { Link } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Ahome = () => {

  const data = {
    labels: ["Books", "Users", "Sellers", "Orders"],
    datasets: [
      {
        label: "BookStore Statistics",
        data: [120, 80, 15, 65],
        backgroundColor: [
          "#8B4513",
          "#D2691E",
          "#CD853F",
          "#A0522D",
        ],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  return (
    <div className="container-fluid bg-light min-vh-100">

      {/* Navbar */}

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">

        <Link className="navbar-brand fw-bold" to="/admin/home">
          📚 BookStore Admin
        </Link>

        <div className="ms-auto">

          <Link
            to="/admin/items"
            className="btn btn-outline-light me-2"
          >
            Books
          </Link>

          <Link
            to="/admin/users"
            className="btn btn-outline-light me-2"
          >
            Users
          </Link>

          <Link
            to="/admin/sellers"
            className="btn btn-outline-light me-2"
          >
            Sellers
          </Link>

          <Link
            to="/"
            className="btn btn-danger"
          >
            Logout
          </Link>

        </div>

      </nav>

      {/* Heading */}

      <div className="container py-4">

        <h2 className="fw-bold text-center mb-4">
          Admin Dashboard
        </h2>

        {/* Cards */}

        <div className="row g-4">

          <div className="col-md-3">
            <div className="card shadow border-0 text-center p-4">
              <h5>Total Books</h5>
              <h2 className="text-primary">120</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow border-0 text-center p-4">
              <h5>Total Users</h5>
              <h2 className="text-success">80</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow border-0 text-center p-4">
              <h5>Total Sellers</h5>
              <h2 className="text-warning">15</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow border-0 text-center p-4">
              <h5>Total Orders</h5>
              <h2 className="text-danger">65</h2>
            </div>
          </div>

        </div>

        {/* Chart */}

        <div className="card shadow mt-5 p-4">

          <h4 className="mb-4 text-center">
            Store Overview
          </h4>

          <Bar data={data} options={options} />

        </div>

        {/* Quick Actions */}

        <div className="row mt-5">

          <div className="col-md-4 mb-3">

            <div className="card shadow p-4 text-center">

              <h4>📚 Manage Books</h4>

              <p>
                Add, edit or remove books from the store.
              </p>

              <Link
                to="/admin/items"
                className="btn btn-primary"
              >
                View Books
              </Link>

            </div>

          </div>

          <div className="col-md-4 mb-3">

            <div className="card shadow p-4 text-center">

              <h4>👨‍💼 Manage Sellers</h4>

              <p>
                View, approve and manage sellers.
              </p>

              <Link
                to="/admin/sellers"
                className="btn btn-success"
              >
                View Sellers
              </Link>

            </div>

          </div>

          <div className="col-md-4 mb-3">

            <div className="card shadow p-4 text-center">

              <h4>👥 Manage Users</h4>

              <p>
                View registered users and purchase history.
              </p>

              <Link
                to="/admin/users"
                className="btn btn-warning"
              >
                View Users
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Ahome;
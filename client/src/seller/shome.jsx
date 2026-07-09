import React from "react";
import { Link } from "react-router-dom";
import Snavbar from "./Snavbar";

const Shome = () => {
  const recentBooks = [
    {
      id: 1,
      title: "Atomic Habits",
      price: "₹499",
      stock: 20,
    },
    {
      id: 2,
      title: "The Alchemist",
      price: "₹399",
      stock: 15,
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      price: "₹599",
      stock: 10,
    },
  ];

  const recentOrders = [
    {
      id: 101,
      customer: "Srivalli",
      amount: "₹998",
      status: "Delivered",
    },
    {
      id: 102,
      customer: "Ashraf",
      amount: "₹499",
      status: "Pending",
    },
    {
      id: 103,
      customer: "Naveen",
      amount: "₹1599",
      status: "Shipped",
    },
  ];

  return (
    <>
      <Snavbar />

      <div className="container py-5">

        <h2 className="mb-4 fw-bold">
          Seller Dashboard
        </h2>

        {/* Dashboard Cards */}

        <div className="row g-4">

          <div className="col-md-3">
            <div className="card shadow border-0 text-center p-4">
              <h5>Total Books</h5>
              <h2 className="text-primary">120</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow border-0 text-center p-4">
              <h5>Total Orders</h5>
              <h2 className="text-success">85</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow border-0 text-center p-4">
              <h5>Total Revenue</h5>
              <h2 className="text-warning">₹75,000</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow border-0 text-center p-4">
              <h5>Low Stock</h5>
              <h2 className="text-danger">8</h2>
            </div>
          </div>

        </div>

        {/* Quick Actions */}

        <div className="row mt-5">

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center">
              <h4>Add Book</h4>

              <p>Add a new book to your store.</p>

              <Link
                to="/seller/addbook"
                className="btn btn-dark"
              >
                Add Book
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center">
              <h4>My Products</h4>

              <p>Manage your listed books.</p>

              <Link
                to="/seller/products"
                className="btn btn-success"
              >
                View Products
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center">
              <h4>Orders</h4>

              <p>Track customer orders.</p>

              <Link
                to="/seller/orders"
                className="btn btn-primary"
              >
                View Orders
              </Link>
            </div>
          </div>

        </div>

        {/* Recent Books */}

        <div className="card shadow mt-5">

          <div className="card-header bg-dark text-white">
            Recent Books
          </div>

          <div className="card-body">

            <table className="table table-hover">

              <thead>

                <tr>
                  <th>Book</th>
                  <th>Price</th>
                  <th>Stock</th>
                </tr>

              </thead>

              <tbody>

                {recentBooks.map((book) => (

                  <tr key={book.id}>

                    <td>{book.title}</td>

                    <td>{book.price}</td>

                    <td>{book.stock}</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* Recent Orders */}

        <div className="card shadow mt-5">

          <div className="card-header bg-dark text-white">
            Recent Orders
          </div>

          <div className="card-body">

            <table className="table table-striped">

              <thead>

                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>

              </thead>

              <tbody>

                {recentOrders.map((order) => (

                  <tr key={order.id}>

                    <td>{order.id}</td>

                    <td>{order.customer}</td>

                    <td>{order.amount}</td>

                    <td>

                      <span
                        className={`badge ${
                          order.status === "Delivered"
                            ? "bg-success"
                            : order.status === "Shipped"
                            ? "bg-primary"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {order.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </>
  );
};

export default Shome;
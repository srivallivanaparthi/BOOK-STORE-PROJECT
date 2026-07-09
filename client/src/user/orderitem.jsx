import React, { useState } from "react";
import { Link } from "react-router-dom";

const MyOrders = () => {
  const [orders] = useState([
    {
      id: 1001,
      book: "Atomic Habits",
      quantity: 2,
      amount: 998,
      date: "10-07-2026",
      status: "Delivered",
    },
    {
      id: 1002,
      book: "The Alchemist",
      quantity: 1,
      amount: 399,
      date: "12-07-2026",
      status: "Shipped",
    },
    {
      id: 1003,
      book: "Rich Dad Poor Dad",
      quantity: 3,
      amount: 1797,
      date: "15-07-2026",
      status: "Pending",
    },
  ]);

  return (
    <div className="container py-5">

      <h2 className="text-center mb-4">
        My Orders
      </h2>

      <div className="table-responsive">

        <table className="table table-bordered table-hover shadow">

          <thead className="table-dark">

            <tr>
              <th>Order ID</th>
              <th>Book</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {orders.map((order) => (

              <tr key={order.id}>

                <td>{order.id}</td>

                <td>{order.book}</td>

                <td>{order.quantity}</td>

                <td>₹{order.amount}</td>

                <td>{order.date}</td>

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

                <td>

                  <Link
                    to={`/order/${order.id}`}
                    className="btn btn-dark btn-sm"
                  >
                    View
                  </Link>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default MyOrders;
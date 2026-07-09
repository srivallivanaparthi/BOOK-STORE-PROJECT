import React, { useState } from "react";
import Snavbar from "./Snavbar";

const Orders = () => {

  const [orders, setOrders] = useState([
    {
      id: 101,
      customer: "Srivalli",
      book: "Atomic Habits",
      quantity: 2,
      amount: 998,
      status: "Pending",
    },
    {
      id: 102,
      customer: "Ashraf",
      book: "The Alchemist",
      quantity: 1,
      amount: 399,
      status: "Delivered",
    },
    {
      id: 103,
      customer: "Naveen",
      book: "Rich Dad Poor Dad",
      quantity: 3,
      amount: 1797,
      status: "Shipped",
    },
  ]);

  const updateStatus = (id) => {
    setOrders(
      orders.map((order) =>
        order.id === id
          ? {
              ...order,
              status:
                order.status === "Pending"
                  ? "Shipped"
                  : order.status === "Shipped"
                  ? "Delivered"
                  : "Delivered",
            }
          : order
      )
    );
  };

  return (
    <>
      <Snavbar />

      <div className="container mt-5">

        <h2 className="mb-4">
          Customer Orders
        </h2>

        <table className="table table-striped table-bordered shadow">

          <thead className="table-dark">

            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Book</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {orders.map((order) => (

              <tr key={order.id}>

                <td>{order.id}</td>

                <td>{order.customer}</td>

                <td>{order.book}</td>

                <td>{order.quantity}</td>

                <td>₹{order.amount}</td>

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

                  <button
                    className="btn btn-info btn-sm"
                    onClick={() => updateStatus(order.id)}
                  >
                    Update Status
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </>
  );
};

export default Orders;
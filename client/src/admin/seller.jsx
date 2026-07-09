import React, { useState } from "react";
import Anavbar from "./Anavbar";

const Seller = () => {

  const [sellers, setSellers] = useState([
    {
      id: 1,
      name: "Mahi",
      email: "mahi@gmail.com",
      phone: "9876543210",
      status: "Approved",
    },
    {
      id: 2,
      name: "Sri",
      email: "sri@gmail.com",
      phone: "123456789",
      status: "Pending",
    },
  ]);

  const toggleStatus = (id) => {
    setSellers(
      sellers.map((seller) =>
        seller.id === id
          ? {
              ...seller,
              status:
                seller.status === "Approved"
                  ? "Blocked"
                  : "Approved",
            }
          : seller
      )
    );
  };

  return (
    <>
      <Anavbar />

      <div className="container mt-5">

        <h2 className="text-center mb-4">
          Manage Sellers
        </h2>

        <table className="table table-striped table-bordered shadow">

          <thead className="table-dark">

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {sellers.map((seller) => (

              <tr key={seller.id}>

                <td>{seller.id}</td>
                <td>{seller.name}</td>
                <td>{seller.email}</td>
                <td>{seller.phone}</td>
                <td>{seller.status}</td>

                <td>

                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => toggleStatus(seller.id)}
                  >
                    Change Status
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

export default Seller;
import React, { useState } from "react";
import Anavbar from "./Anavbar";

const Users = () => {

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Srivalli",
      email: "srivalli@gmail.com",
      orders: 5,
    },
    {
      id: 2,
      name: "Ashraf",
      email: "ashraf@gmail.com",
      orders: 2,
    },
    {
      id: 3,
      name: "Dileep",
      email: "dileep@gmail.com",
      orders: 4,
    },
  ]);

  const removeUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <>
      <Anavbar />

      <div className="container mt-5">

        <h2 className="text-center mb-4">
          Registered Users
        </h2>

        <table className="table table-hover table-bordered shadow">

          <thead className="table-dark">

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Total Orders</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr key={user.id}>

                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.orders}</td>

                <td>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeUser(user.id)}
                  >
                    Remove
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

export default Users;
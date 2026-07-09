import React, { useState } from "react";
import axios from "axios";
import Snavbar from "./Snavbar";

const Addbook = () => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    image: null,
  });

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setBook({
        ...book,
        image: e.target.files[0],
      });
    } else {
      setBook({
        ...book,
        [e.target.name]: e.target.value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", book.title);
    formData.append("author", book.author);
    formData.append("category", book.category);
    formData.append("price", book.price);
    formData.append("stock", book.stock);
    formData.append("description", book.description);
    formData.append("image", book.image);

    try {
      // Backend API
      // await axios.post("http://localhost:5000/api/books/add", formData);

      console.log(book);

      alert("Book Added Successfully!");

      setBook({
        title: "",
        author: "",
        category: "",
        price: "",
        stock: "",
        description: "",
        image: null,
      });

      document.getElementById("image").value = "";
    } catch (error) {
      console.log(error);
      alert("Failed to Add Book");
    }
  };

  return (
    <>
      <Snavbar />

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-8">

            <div className="card shadow p-4">

              <h2 className="text-center mb-4">
                Add New Book
              </h2>

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Book Title</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={book.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Author</label>
                  <input
                    type="text"
                    className="form-control"
                    name="author"
                    value={book.author}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Category</label>

                    <select
                      className="form-select"
                      name="category"
                      value={book.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Category</option>
                      <option>Programming</option>
                      <option>Novel</option>
                      <option>Science</option>
                      <option>History</option>
                      <option>Self Help</option>
                      <option>Finance</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Price</label>
                    <input
                      type="number"
                      className="form-control"
                      name="price"
                      value={book.price}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                <div className="mb-3">
                  <label className="form-label">Stock</label>
                  <input
                    type="number"
                    className="form-control"
                    name="stock"
                    value={book.stock}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    rows="5"
                    className="form-control"
                    name="description"
                    value={book.description}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="mb-4">
                  <label className="form-label">
                    Upload Book Image
                  </label>

                  <input
                    type="file"
                    id="image"
                    className="form-control"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-dark w-100"
                >
                  Add Book
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default Addbook;
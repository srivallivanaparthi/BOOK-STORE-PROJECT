import Book from "../models/Book.js";

// ================= Add Book =================
export const addBook = async (req, res) => {
  try {
    const {
      title,
      author,
      category,
      price,
      stock,
      description,
    } = req.body;

    const newBook = await Book.create({
      title,
      author,
      category,
      price,
      stock,
      description,
      image: req.file ? req.file.filename : "",
    });

    res.status(201).json({
      success: true,
      message: "Book Added Successfully",
      book: newBook,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= Get All Books =================
export const getBooks = async (req, res) => {
  try {

    const books = await Book.find();

    res.status(200).json({
      success: true,
      books,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= Get Single Book =================
export const getBook = async (req, res) => {
  try {

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book Not Found",
      });
    }

    res.status(200).json({
      success: true,
      book,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= Update Book =================
export const updateBook = async (req, res) => {
  try {

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Book Updated Successfully",
      updatedBook,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ================= Delete Book =================
export const deleteBook = async (req, res) => {
  try {

    await Book.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Book Deleted Successfully",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
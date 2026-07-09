import express from "express";

import {
  addBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook,
} from "../controllers/BookController.js";

import authMiddleware from "../middlewares/authMiddleware.js";
import { sellerOnly } from "../middlewares/roleMiddleware.js";

import upload from "../middlewares/upload.js";

const router = express.Router();

// Public
router.get("/", getBooks);
router.get("/:id", getBook);

// Seller
router.post(
  "/add",
  authMiddleware,
  sellerOnly,
  upload.single("image"),
  addBook
);

router.put(
  "/:id",
  authMiddleware,
  sellerOnly,
  updateBook
);

router.delete(
  "/:id",
  authMiddleware,
  sellerOnly,
  deleteBook
);

export default router;
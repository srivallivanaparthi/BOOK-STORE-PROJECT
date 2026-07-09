import express from "express";

import {
  registerAdmin,
  loginAdmin,
  getUsers,
  getSellers,
  getAllBooks,
  deleteBook,
} from "../controllers/AdminControllers.js";

import authMiddleware from "../middlewares/authMiddleware.js";
import { adminOnly } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Public
router.post("/signup", registerAdmin);
router.post("/login", loginAdmin);

// Protected
router.get("/users", authMiddleware, adminOnly, getUsers);

router.get("/sellers", authMiddleware, adminOnly, getSellers);

router.get("/books", authMiddleware, adminOnly, getAllBooks);

router.delete(
  "/book/:id",
  authMiddleware,
  adminOnly,
  deleteBook
);

export default router;
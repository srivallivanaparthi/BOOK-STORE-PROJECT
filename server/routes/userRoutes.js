import express from "express";

import {
  registerUser,
  loginUser,
} from "../controllers/UsersController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public Routes
router.post("/signup", registerUser);
router.post("/login", loginUser);

// Protected Route
router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

export default router;
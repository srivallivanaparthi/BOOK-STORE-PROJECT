import express from "express";

import {
  registerSeller,
  loginSeller,
} from "../controllers/SellerControllers.js";

import authMiddleware from "../middlewares/authMiddleware.js";
import { sellerOnly } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Public Routes
router.post("/signup", registerSeller);
router.post("/login", loginSeller);

// Protected Route
router.get(
  "/profile",
  authMiddleware,
  sellerOnly,
  (req, res) => {
    res.json({
      success: true,
      seller: req.user,
    });
  }
);

export default router;
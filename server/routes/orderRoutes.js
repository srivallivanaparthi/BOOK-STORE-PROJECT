import express from "express";

import {
  placeOrder,
  getUserOrders,
  getSellerOrders,
  updateOrderStatus,
} from "../controllers/OrderController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// User
router.post("/", authMiddleware, placeOrder);

router.get(
  "/user/:userId",
  authMiddleware,
  getUserOrders
);

// Seller
router.get(
  "/seller/:sellerId",
  authMiddleware,
  getSellerOrders
);

router.put(
  "/:id",
  authMiddleware,
  updateOrderStatus
);

export default router;
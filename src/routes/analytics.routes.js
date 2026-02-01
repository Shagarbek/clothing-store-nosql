import express from "express";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import { Order } from "../models/Order.js";

const router = express.Router();

// GET /analytics/top-products (admin)
router.get("/top-products", requireAuth, requireRole("admin"), async (req, res) => {
  const data = await Order.aggregate([
    { $unwind: "$items" },
    {
      $group: {
        _id: "$items.productId",
        totalQty: { $sum: "$items.qty" },
        revenue: { $sum: { $multiply: ["$items.qty", "$items.price"] } }
      }
    },
    { $sort: { totalQty: -1 } },
    { $limit: 10 }
  ]);

  res.json(data);
});

// GET /analytics/revenue-by-category (admin)
// join: Order.items.productId -> products -> categoryId -> group
router.get("/revenue-by-category", requireAuth, requireRole("admin"), async (req, res) => {
  const data = await Order.aggregate([
    { $unwind: "$items" },
    {
      $lookup: {
        from: "products",
        localField: "items.productId",
        foreignField: "_id",
        as: "p"
      }
    },
    { $unwind: "$p" },
    {
      $group: {
        _id: "$p.categoryId",
        revenue: { $sum: { $multiply: ["$items.qty", "$items.price"] } },
        totalQty: { $sum: "$items.qty" }
      }
    },
    { $sort: { revenue: -1 } },
    { $limit: 20 }
  ]);

  res.json(data);
});

export default router;

import express from "express";
import mongoose from "mongoose";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";

const router = express.Router();

// POST /orders  (customer/admin) create order
router.post("/", requireAuth, async (req, res) => {
  const items = req.body?.items;
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "items[] required" });
  }

  // validate ids + qty
  for (const it of items) {
    if (!mongoose.isValidObjectId(it.productId)) return res.status(400).json({ error: "bad productId" });
    if (!it.qty || Number(it.qty) < 1) return res.status(400).json({ error: "qty must be >= 1" });
  }

  // load products to calculate total + snapshot prices
  const productIds = items.map(i => i.productId);
  const products = await Product.find({ _id: { $in: productIds } }).select("price stock categoryId name");
  if (products.length !== productIds.length) return res.status(400).json({ error: "some products not found" });

  const pMap = new Map(products.map(p => [p._id.toString(), p]));

  // check stock + build orderItems
  const orderItems = [];
  let total = 0;

  for (const it of items) {
    const p = pMap.get(String(it.productId));
    const qty = Number(it.qty);

    if (p.stock < qty) return res.status(400).json({ error: `not enough stock for ${p._id}` });

    orderItems.push({ productId: p._id, qty, price: p.price });
    total += p.price * qty;
  }

  // decrease stock (simple version)
  for (const it of orderItems) {
    await Product.updateOne({ _id: it.productId }, { $inc: { stock: -it.qty } });
  }

  const created = await Order.create({
    userId: req.user.id,
    items: orderItems,
    total
  });

  res.status(201).json(created);
});

// GET /orders/my  (customer/admin) my orders
router.get("/my", requireAuth, async (req, res) => {
  const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(100);
  res.json(orders);
});

// GET /orders  (admin) all orders
router.get("/", requireAuth, requireRole("admin"), async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 }).limit(200);
  res.json(orders);
});

export default router;

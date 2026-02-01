import express from "express";
import mongoose from "mongoose";
import { Product } from "../models/Product.js";
import { requireAuth, requireRole } from "../middlewares/auth.js";

const router = express.Router();

/* GET /products  (list) */
router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.name) filter.name = { $regex: req.query.name, $options: "i" };
  if (req.query.categoryId && mongoose.isValidObjectId(req.query.categoryId)) {
    filter.categoryId = req.query.categoryId;
  }

  const sort = {};
  if (req.query.sort) {
    const field = req.query.sort.startsWith("-") ? req.query.sort.slice(1) : req.query.sort;
    sort[field] = req.query.sort.startsWith("-") ? -1 : 1;
  }

  const items = await Product.find(filter).sort(sort).limit(200);
  res.json(items);
});

/* POST /products (create) */
router.post("/", requireAuth, requireRole("admin"), async (req, res) => {
  const { name, brand, price, stock, categoryId } = req.body || {};
  if (!name || price == null || stock == null || !categoryId) {
    return res.status(400).json({ error: "name, price, stock, categoryId required" });
  }

  const created = await Product.create({
    name,
    brand: brand || "",
    price: Number(price),
    stock: Number(stock),
    categoryId
  });

  res.status(201).json(created);
});

/* PATCH /products/:id (update) */
router.patch("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: "bad id" });

  const patch = {};
  ["name", "brand", "categoryId"].forEach(k => {
    if (req.body?.[k] !== undefined && req.body?.[k] !== "") patch[k] = req.body[k];
  });
  if (req.body?.price !== undefined && req.body?.price !== "") patch.price = Number(req.body.price);
  if (req.body?.stock !== undefined && req.body?.stock !== "") patch.stock = Number(req.body.stock);

  const updated = await Product.findByIdAndUpdate(id, { $set: patch }, { new: true });
  if (!updated) return res.status(404).json({ error: "not found" });
  res.json(updated);
});

/* DELETE /products/:id (delete) */
router.delete("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: "bad id" });

  const deleted = await Product.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ error: "not found" });
  res.json({ ok: true, deletedId: id });
});

export default router;

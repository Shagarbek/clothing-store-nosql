import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./src/routes/auth.routes.js";
import productsRoutes from "./src/routes/products.routes.js";
import categoriesRoutes from "./src/routes/categories.routes.js";
import ordersRoutes from "./src/routes/orders.routes.js";
import analyticsRoutes from "./src/routes/analytics.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use((err, req, res, next) => {
  console.error("ERR:", err);
  res.status(500).json({ error: err.message || "Server error" });
});


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// FRONTEND
app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "public", "login.html")));

// API
app.get("/api/health", (req, res) => res.json({ ok: true }));

app.use("/auth", authRoutes);
app.use("/products", productsRoutes);
app.use("/categories", categoriesRoutes);
app.use("/orders", ordersRoutes);
app.use("/analytics", analyticsRoutes);

// START
if (!process.env.MONGO_URI) { console.error("MONGO_URI missing"); process.exit(1); }
if (!process.env.JWT_SECRET) { console.error("JWT_SECRET missing"); process.exit(1); }

await mongoose.connect(process.env.MONGO_URI);
console.log("MongoDB connected");

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

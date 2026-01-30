import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import express from "express";
import cors from "cors";
import { createClient } from "@supabase/supabase-js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ENV
const PORT = process.env.PORT || 5000;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;

// Check ENV
if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("❌ Missing Supabase ENV variables");
  process.exit(1);
}

// Supabase client
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ============================
// ✅ TEST ROUTE
// ============================
app.get("/", (req, res) => {
  res.send("🚀 BestMarket API is running!");
});

// ============================
// ✅ GET CATEGORIES
// ============================
app.get("/api/categories", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("id");

    if (error) throw error;

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ============================
// ✅ GET PRODUCTS
// ============================
app.get("/api/products", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: false });

    if (error) throw error;

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ============================
// ✅ GET PRODUCTS BY CATEGORY
// ============================
app.get("/api/products/category/:id", async (req, res) => {
  try {
    const categoryId = req.params.id;

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("category_id", categoryId);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================
// ✅ SEARCH PRODUCTS
// ============================
app.get("/api/products/search/:q", async (req, res) => {
  try {
    const q = req.params.q;

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .ilike("name", `%${q}%`);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// ============================
// ✅ GET SINGLE PRODUCT BY ID
// ============================
app.get("/api/products/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single(); // 👈 заавал 1 мөр авна

    if (error) throw error;

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(404).json({ error: "Product not found" });
  }
});

// ============================
// 🚀 START SERVER
// ============================
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

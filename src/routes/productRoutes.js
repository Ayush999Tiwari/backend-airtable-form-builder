const express = require("express");
const router = express.Router();
const Product = require("../model/product");

// CREATE PRODUCT
router.post("/", async (req, res) => {
  try {
    const { name, price, description, category, image, stock, createdBy } =
      req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    const product = await Product.create({
      name,
      price,
      description,
      category,
      image,
      stock,
      createdBy,
    });

    res.json({ msg: "Product created", product });
  } catch (err) {
    res.status(500).json({ msg: "Server error", err });
  }
});

// GET ALL PRODUCTS
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err });
  }
});

// GET SINGLE PRODUCT
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ msg: "Not found" });

    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err });
  }
});

// UPDATE PRODUCT
router.put("/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({ msg: "Product updated", updated });
  } catch (err) {
    res.status(500).json({ msg: "Server error", err });
  }
});

// DELETE PRODUCT
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ msg: "Product deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Server error", err });
  }
});

module.exports = router;

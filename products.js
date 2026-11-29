
const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all products
router.get("/", (req, res) => {
    db.query("SELECT * FROM products", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// Add product
router.post("/", (req, res) => {
    const { name, price, description, stock } = req.body;

    db.query(
        "INSERT INTO products (name, price, description, stock) VALUES (?, ?, ?, ?)",
        [name, price, description, stock],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Product added successfully", id: result.insertId });
        }
    );
});

// Update product
router.put("/:id", (req, res) => {
    const { name, price, description, stock } = req.body;

    db.query(
        "UPDATE products SET name=?, price=?, description=?, stock=? WHERE id=?",
        [name, price, description, stock, req.params.id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Product updated successfully" });
        }
    );
});

// Delete product
router.delete("/:id", (req, res) => {
    db.query("DELETE FROM products WHERE id=?", [req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Product deleted successfully" });
    });
});

module.exports = router;

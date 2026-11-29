
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");
const productRoutes = require("./routes/products");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("ShopKart Backend is running!");
});

app.use("/api/products", productRoutes);
app.get("/test", (req, res) => {
    res.send("Test Route Working!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

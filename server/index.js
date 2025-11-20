const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "productdb",
  password: "tahreem123",
  port: 5432,
});

// Route to save product
app.post("/api/products", async (req, res) => {
  const { name, price, description } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO products (name, price, description) VALUES ($1, $2, $3) RETURNING *",
      [name, price, description]
    );

    res.json({
      message: "Product saved successfully",
      product: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error saving product");
  }
});

// Fetch all products
app.get("/api/products", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows);
  } catch (err) {
    res.status(500).send("Error fetching products");
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

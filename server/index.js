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

// CREATE Product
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
    console.error("CREATE ERROR:", err);
    res.status(500).send("Error saving product");
  }
});

// READ all products
app.get("/api/products", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows);
  } catch (err) {
    console.error("FETCH ALL ERROR:", err);
    res.status(500).send("Error fetching products");
  }
});

// READ single product (for editing screen)
app.get("/api/products/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error("FETCH ONE ERROR:", err);
    res.status(500).send("Error fetching product");
  }
});

// UPDATE product
app.put("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  const { name, price, description } = req.body;

  try {
    const result = await pool.query(
      "UPDATE products SET name=$1, price=$2, description=$3 WHERE id=$4 RETURNING *",
      [name, price, description, id]
    );

    res.json({
      message: "Product updated successfully",
      product: result.rows[0],
    });
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).send("Error updating product");
  }
});

// DELETE product
app.delete("/api/products/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM products WHERE id = $1", [id]);
    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).send("Error deleting product");
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

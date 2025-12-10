import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ProductList.css";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", price: "", description: "" });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error loading products", error);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    await axios.delete(`http://localhost:5000/api/products/${id}`);
    loadProducts();
  };

  const startEdit = (p) => {
    setEditing(p.id);
    setForm({
      name: p.name,
      price: p.price,
      description: p.description,
    });
  };

  const updateProduct = async () => {
    await axios.put(`http://localhost:5000/api/products/${editing}`, form);
    setEditing(null);
    loadProducts();
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h2>Product List</h2>

      {/* EDIT FORM */}
      {editing && (
        <div style={{ border: "1px solid gray", padding: "20px", marginBottom: "20px" }}>
          <h3>Edit Product</h3>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
          /><br /><br />

          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Price"
          /><br /><br />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
          /><br /><br />

          <div className="edit-buttons">
  <button className="update-btn" onClick={updateProduct}>Update</button>
  <button className="cancel-btn" onClick={() => setEditing(null)}>Cancel</button>
</div>

        </div>
      )}

      {/* PRODUCT TABLE */}
      <table border="1" cellPadding="10" style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="5">No products found</td>
            </tr>
          ) : (
            products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>{p.description}</td>
                 <td style={{ display: "flex", gap: "10px" }}>
  <button
    style={{
      padding: "6px 12px",
      background: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontWeight: "bold"
    }}
    onClick={() => startEdit(p)}
  >
    Edit
  </button>

  <button
    style={{
      padding: "6px 12px",
      background: "#dc3545",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontWeight: "bold"
    }}
    onClick={() => deleteProduct(p.id)}
  >
    Delete
  </button>
</td>

              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;

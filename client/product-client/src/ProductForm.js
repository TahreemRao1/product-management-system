import React, { useState } from "react";
import axios from "axios";

function ProductForm() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const res = await axios.post("http://localhost:5000/api/products", product);

      alert("Product Registered Successfully!");
      console.log(res.data);
      
      setProduct({ name: "", price: "", description: "" });

    } catch (err) {
      alert("Error saving product");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>Product Registration</h2>
      <form onSubmit={handleSubmit}>
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
        />

        <label>Price</label>
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
        ></textarea>

        <button type="submit">Register Product</button>
      </form>

      <style>{`
        input, textarea {
          width: 100%;
          margin-bottom: 10px;
          padding: 8px;
        }
        button {
          width: 100%;
          padding: 10px;
          background: blue;
          color: white;
          border: none;
        }
      `}</style>
    </div>
  );
}

export default ProductForm;

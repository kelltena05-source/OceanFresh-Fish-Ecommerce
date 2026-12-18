
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../product.css";

function AddProduct() {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    imageUrl: "",
    stock: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const price = Number(product.price);
    const stock = Number(product.stock);

    // Validate price
    if (product.price === "" || !Number.isFinite(price) || price < 0) {
      setMessage("Price must be a valid number greater than or equal to 0.");
      return;
    }

    // Validate stock
    if (
      product.stock === "" ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      setMessage("Stock must be a whole number greater than or equal to 0.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...product,
          price,
          stock,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add product");
      }

      setMessage("Product added successfully!");

      setTimeout(() => {
        navigate("/admin/products");
      }, 1000);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="products-page">
      <header className="products-header">
        <h2>🐟 OceanFresh Admin</h2>
        <Link to="/admin/products">Back to Products</Link>
      </header>

      <main className="products-content">
        <h1>Add New Product</h1>
        <p>Enter the seafood product details below.</p>

        <form className="product-form" onSubmit={handleSubmit}>
          <label>Product Name</label>
          <input
            type="text"
            name="name"
            placeholder="Example: Fresh Salmon"
            value={product.name}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Enter product description"
            value={product.description}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Fresh Fish">Fresh Fish</option>
            <option value="Prawns">Prawns</option>
            <option value="Crab">Crab</option>
            <option value="Shellfish">Shellfish</option>
          </select>

          <label>Price (₹)</label>
          <input
            type="number"
            name="price"
            placeholder="Enter price"
            min="0"
            step="0.01"
            value={product.price}
            onChange={handleChange}
            required
          />

          <label>Image URL</label>
          <input
            type="url"
            name="imageUrl"
            placeholder="Paste product image URL"
            value={product.imageUrl}
            onChange={handleChange}
          />

          <label>Stock Quantity</label>
          <input
            type="number"
            name="stock"
            placeholder="Enter available quantity"
            min="0"
            step="1"
            value={product.stock}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Adding Product..." : "Add Product"}
          </button>

          {message && <p>{message}</p>}
        </form>
      </main>
    </div>
  );
}

export default AddProduct;

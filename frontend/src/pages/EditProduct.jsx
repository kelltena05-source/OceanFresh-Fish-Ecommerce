
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import "../product.css";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    imageUrl: "",
    stock: "",
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/products/${id}`
        );

        if (!response.ok) throw new Error("Product not found");

        const data = await response.json();
        setProduct({
          name: data.name || "",
          description: data.description || "",
          category: data.category || "",
          price: data.price ?? "",
          imageUrl: data.imageUrl || "",
          stock: data.stock ?? "",
        });
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...product,
            price: Number(product.price),
            stock: Number(product.stock),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Update failed");

      alert("Product updated successfully!");
      navigate("/admin/products");
    } catch (error) {
      setMessage(error.message);
    }
  };

  if (loading) return <p>Loading product...</p>;

  return (
    <div className="products-page">
      <header className="products-header">
        <h2>🐟 OceanFresh Admin</h2>
        <Link to="/admin/products">Back to Products</Link>
      </header>

      <main className="products-content">
        <h1>Edit Product</h1>

        <form className="product-form" onSubmit={handleSubmit}>
          <label>Product Name</label>
          <input name="name" value={product.name} onChange={handleChange} required />

          <label>Description</label>
          <textarea
            name="description"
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
            value={product.imageUrl}
            onChange={handleChange}
          />

          <label>Stock Quantity</label>
          <input
            type="number"
            name="stock"
            min="0"
            value={product.stock}
            onChange={handleChange}
            required
          />

          <button type="submit">Update Product</button>

          {message && <p>{message}</p>}
        </form>
      </main>
    </div>
  );
}

export default EditProduct;

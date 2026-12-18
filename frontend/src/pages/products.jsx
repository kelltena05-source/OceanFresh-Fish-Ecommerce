
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../product.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");
      if (!response.ok) throw new Error("Unable to load products");

      const data = await response.json();
      setProducts(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/products/${id}`,
        { method: "DELETE" }
      );

      if (!response.ok) throw new Error("Failed to delete product");

      setProducts((prev) => prev.filter((item) => item._id !== id));
      setMessage("Product deleted successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="products-page">
      <header className="products-header">
        <h2>🐟 OceanFresh Admin</h2>
        <Link to="/admin">Back to Dashboard</Link>
      </header>

      <main className="products-content">
        <div className="products-title">
          <div>
            <h1>Manage Products</h1>
            <p>View, edit and delete seafood products.</p>
          </div>

          <Link to="/admin/add-product" className="add-product-btn">
            + Add Product
          </Link>
        </div>

        {message && <p>{message}</p>}

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products available yet.</p>
        ) : (
          <div className="products-table-container">
            <table className="products-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <img
                        src={product.imageUrl || "https://placehold.co/60x60?text=Fish"}
                        alt={product.name}
                        width="55"
                        height="55"
                      />
                    </td>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price}</td>
                    <td>{product.stock}</td>
                    <td>
                      <Link
                        to={`/admin/edit-product/${product._id}`}
                        className="edit-btn"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => deleteProduct(product._id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default Products;


import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../product.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");

      if (!response.ok) {
        throw new Error("Unable to load products");
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError("Could not load products. Please check your backend server.");
      console.error(err);
    } finally {
      setLoading(false);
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
            <p>View and manage your seafood products.</p>
          </div>
        </div>

        {loading && <p>Loading products...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p>No products available yet.</p>
        )}

        {!loading && products.length > 0 && (
          <div className="products-table-container">
            <table className="products-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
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

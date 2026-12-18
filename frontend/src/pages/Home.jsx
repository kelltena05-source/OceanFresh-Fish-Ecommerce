
import { useEffect, useState } from "react";
import "../App.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);

    setTimeout(() => {
      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load products");
        return response.json();
      })
      .then((data) => setProducts(data))
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="website">
      <header className="navbar">
        <a href="#home" className="logo">🐟 OceanFresh</a>

        <nav>
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#products" className="shop-button">Shop Now</a>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <span>FRESH FROM THE OCEAN</span>
          <h1>Fresh Seafood.<br />Delivered With Care.</h1>
          <p>
            Discover fresh fish and seafood, carefully selected
            to bring the taste of the ocean to your home.
          </p>
          <a href="#products" className="primary-button">
            Explore Products →
          </a>
        </div>
      </section>

      <section className="section" id="categories">
        <span className="subtitle">EXPLORE OUR COLLECTION</span>
        <h2>Shop By Category</h2>

        <div className="category-list">
          <div
            className="category-card"
            onClick={() => handleCategoryClick("Fresh Fish")}
          >
            🐟
            <h3>Fresh Fish</h3>
          </div>

          <div
            className="category-card"
            onClick={() => handleCategoryClick("Prawns")}
          >
            🦐
            <h3>Prawns</h3>
          </div>

          <div
            className="category-card"
            onClick={() => handleCategoryClick("Crab")}
          >
            🦀
            <h3>Crabs</h3>
          </div>

          <div
            className="category-card"
            onClick={() => handleCategoryClick("Shellfish")}
          >
            🦪
            <h3>Shellfish</h3>
          </div>
        </div>
      </section>

      <section className="section products" id="products">
        <span className="subtitle">OUR BEST SELECTION</span>
        <h2>Fresh Catch Of The Day</h2>
        <p>Explore our collection of fresh seafood.</p>

        <button
          className="primary-button"
          onClick={() => handleCategoryClick("All")}
        >
          View All Products
        </button>

        {loading && <p>Loading products...</p>}

        {!loading && filteredProducts.length === 0 && (
          <p>No products available in this category.</p>
        )}

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product._id}>
              <img
                src={product.imageUrl}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/400x300?text=Fresh+Fish";
                }}
              />

              <div className="product-info">
                <span className="subtitle">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <div className="product-bottom">
                  <strong>₹{product.price}</strong>
                  <span>
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact">
        <h2>🐟 OceanFresh</h2>
        <p>Freshness You Can Trust, Quality You Can Taste.</p>
        <p>Email: oceanfresh@example.com</p>
        <p>© 2026 OceanFresh. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;

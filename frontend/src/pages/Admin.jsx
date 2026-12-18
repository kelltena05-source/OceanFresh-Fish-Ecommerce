
import { Link } from "react-router-dom";
import { LayoutDashboard, Package, PlusCircle, Home } from "lucide-react";

function Admin() {
  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>🐟 OceanFresh</h2>
        <p>ADMIN PANEL</p>

        <Link to="/admin">
          <LayoutDashboard size={18} /> Dashboard
        </Link>

        <Link to="/admin/products">
          <Package size={18} /> Products
        </Link>

        <Link to="/">
          <Home size={18} /> View Website
        </Link>
      </aside>

      <main className="admin-main">
        <h1>Dashboard</h1>
        <p>Welcome to OceanFresh Admin Panel!</p>

        <div className="admin-cards">
          <div className="admin-card">
            <Package size={30} />
            <h3>Manage Products</h3>
            <p>Add, edit and delete seafood products.</p>
            <Link to="/admin/products">View Products →</Link>
          </div>

          <div className="admin-card">
            <PlusCircle size={30} />
            <h3>Add New Product</h3>
            <p>Add fresh seafood to your store.</p>
            <Link to="/admin/products">Add Product →</Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Admin;

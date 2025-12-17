import { Outlet, Link } from "react-router-dom";
import { FaShoppingCart, FaUserCircle } from "react-icons/fa";
import "./Layout.css";

export default function Layout() {
  const isLoggedIn = false;
  const cartCount = 2;
  const services = [
  { name: "Technology Consulting", path: "technology-consulting" },
  { name: "Software Product Engineering", path: "software-product-engineering" },
  { name: "Embedded & IoT", path: "embedded-iot" },
  { name: "Cloud Solutions & Consulting", path: "cloud-solutions" },
  { name: "Intelligent Platforms & Automation", path: "intelligent-platforms" },
  { name: "Immersive Tech", path: "immersive-tech" },
  { name: "Data & Analytics", path: "data-analytics" },
  { name: "AI Consulting & Implementation", path: "ai-consulting" },
  { name: "Security & Quality", path: "security-quality" }
];
const Categories = [
  { name: "EcommerceProcurement", path: "EcommerceProcurement" },
  { name: "categoryfilter", path: "categoryfilter" },
  { name: "productcard", path: "productcard" },
  { name: "cartsummary", path: "cartsummary" },
  { name: "invoicepreview", path: "invoicepreview" },
  { name: "ordertracker", path: "ordertracker" },
  { name: "pricecontrols", path: "pricecontrols" }
];


  return (
    <>
      <header className="navbar">
        <div className="nav-left">
          <div className="brand">
            <img src="/img/gtpl_logo.png" className="logo" alt="GTPL Logo" />
          </div>

          <nav className="navlinks">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <div className="dropdown">
  <button className="dropbtn">Products ▾</button>
  <div className="dropdown-content">
    {Categories.map((cat, index) => (
      <Link key={index} to={`/products/${cat.path}`}>
        {cat.name}
      </Link>
    ))}
  </div>
</div>

            

             
    
            {/* 🔽 Dropdown added here */}
            <div className="dropdown">
  <button className="dropbtn">What We Do ▾</button>
  <div className="dropdown-content">
    {services.map((service, index) => (
      <Link key={index} to={`/what-we-do/${service.path}`}>
        {service.name}
      </Link>
    ))}
  </div>
</div>

            <Link to="/project">Project</Link>
            <Link to="/support">Support</Link>
            <Link to="/RTI_GRM_Policy">RTI_GRM_Policy</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>

        <div className="nav-right">
          <Link to="/cart" className="cart-icon">
            <FaShoppingCart size={22} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          {isLoggedIn ? (
            <div className="user-dropdown">
              <FaUserCircle size={24} className="avatar" />
              <div className="dropdown-menu">
                <Link to="/profile">Profile</Link>
                <Link to="/orders">Orders</Link>
                <button>Logout</button>
              </div>
            </div>
          ) : (
            <div className="authlinks">
              <Link to="/login">Login</Link> / <Link to="/register">Register</Link>
            </div>
          )}
        </div>
      </header>

      <main className="content">
        <Outlet />
      </main>

      <footer className="footer">
        © copyright 2025 by gtplindia.com
      </footer>
    </>
  );
}

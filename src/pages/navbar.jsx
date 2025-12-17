import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <span style={{color:'#22c55e'}}>●</span> CRM Commerce
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/support">Support</Link>
        </div>
        <div className="row">
          <input className="input" placeholder="Search products..." style={{width:260}} />
          <Link to="/login" className="btn">Login / Register</Link>
          <Link to="/cart" className="btn">
            <FaShoppingCart /> <span style={{marginLeft:4}}>2</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

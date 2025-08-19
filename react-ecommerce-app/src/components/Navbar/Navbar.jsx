import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ cart, searchTerm, setSearchTerm }) => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">
          ClickMart
        </Link>
        <Link to="/blog" className="nav-link">
          Blog
        </Link>
      </div>

      <div className="navbar-right">
        <input
          type="text"
          placeholder="Search Products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="navbar-search"
        />
        <Link to="/cart" className="nav-link">
          Cart ({cart.reduce((total, item) => total + item.qty, 0)})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

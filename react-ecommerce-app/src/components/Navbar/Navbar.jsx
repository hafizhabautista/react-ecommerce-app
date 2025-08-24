import { useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import "./Navbar.css";

const Navbar = ({ cart, searchTerm, setSearchTerm }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <nav className={`navbar ${menuOpen ? "active" : ""}`}>
      <div className="navbar-left">
        <Link to="/" className="logo">
          ClickMart
        </Link>
        <div className="desktop-only">
          <Link to="/blog" className="nav-link">
            Blog
          </Link>
          <Link to="/contact" className="nav-link">
            Contact
          </Link>
        </div>
      </div>

      <div className="navbar-right">
        <div className="search-container desktop-only">
          <input
            type="text"
            placeholder="Search Products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="navbar-search"
          />
          <FaSearch className="search-icon" />
        </div>

        <Link to="/cart" className="cart-link">
          <FaShoppingCart className="cart-icon" />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <Link
          to="/blog"
          className="nav-link"
          onClick={() => setMenuOpen(false)}
        >
          Blog
        </Link>
        <Link
          to="/contact"
          className="nav-link"
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </Link>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search Products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="navbar-search"
          />
          <FaSearch className="search-icon" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

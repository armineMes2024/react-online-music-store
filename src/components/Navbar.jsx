import "./Navbar.css";
import { Link } from "react-router-dom";
function Navbar({ cartCount, toggleTheme, theme }) {
  return (
    <header className="navbar">
      <h1 className="logo">
        <Link to="/"><span>Record</span> Store</Link>
      </h1>
      <div className="navbar-actions">
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>
        <Link to="/cart" className="cart-link">
          Cart
          {cartCount > 0 && (
            <span className="cart-count">{cartCount}</span>
          )}
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
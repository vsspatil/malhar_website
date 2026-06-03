import { useState } from "react";
import { Link } from "react-router-dom";
import "../Styles/carousel.css"; // reuse same CSS

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="hero-navbar">

      {/* ===== DESKTOP NAVBAR ===== */}
      <div className="nav-desktop">
        <div className="nav-logo">
          <Link to="/">
            <img src="/icons/logo.png" alt="Company Logo" />
          </Link>
        </div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/hiring">Career</Link></li>
          <li><Link to="/ad">Proposal</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        <div className="nav-call">
          <img src="/icons/call.png" alt="Call Icon" />
          <span>9762628065</span>
        </div>
      </div>

      {/* ===== MOBILE NAVBAR ===== */}
      <div className="nav-mobile">
        <div className="nav-logo">
          <Link to="/">
            <img src="/icons/logo.png" alt="Company Logo" />
          </Link>
        </div>

        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="nav-call">
          <img src="/icons/call.png" alt="Call Icon" />
          <span>9762628065</span>
        </div>
      </div>

      {/* ===== MOBILE MENU ===== */}
      <ul className={`mobile-menu ${menuOpen ? "show" : ""}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
        <li><Link to="/hiring" onClick={() => setMenuOpen(false)}>Career</Link></li>
         <li><Link to="/ad" onClick={() => setMenuOpen(false)}>Proposal</Link></li>
        <li><Link to="/gallery" onClick={() => setMenuOpen(false)}>Gallery</Link></li>
        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
      </ul>

    </nav>
  );
};

export default Navbar;

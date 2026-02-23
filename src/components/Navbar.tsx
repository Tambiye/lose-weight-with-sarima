// Navbar.tsx ✅ (TypeScript + React Router + Lucide + Theme Toggle) - no errors
import { useState, useEffect, useCallback } from "react";
import { useLocation, Link } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "./useTheme";

type CSSVars = React.CSSProperties & { [key: `--${string}`]: string | number };

function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const [isOpen, setIsOpen] = useState(false);
  const [showBg, setShowBg] = useState(false);
  const [shrinkLogo, setShrinkLogo] = useState(false);

  const { theme, toggleTheme } = useTheme();

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  // Scroll behavior
  useEffect(() => {
    const handleScroll = () => {
      if (isHome) {
        const heroHeight = window.innerHeight;
        setShowBg(window.scrollY > heroHeight);
      } else {
        setShowBg(true);
      }
      setShrinkLogo(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  // Close menu + scroll to top on route change
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Non-home pages: force bg + shrink
  useEffect(() => {
    setShowBg(!isHome);
    setShrinkLogo(!isHome);
  }, [isHome]);

  const linkStyle = (i: number): CSSVars => ({ "--i": i });

  return (
    <nav className={`navbar ${showBg ? "navbar-bg" : ""}`}>
      <Link
        to="/"
        className={`logo ${shrinkLogo ? "shrink" : ""}`}
        onClick={closeMenu}
      >
        <h2>
          AMY<span className="highlight">RA</span>
        </h2>
      </Link>

      {/* Desktop links */}
      <ul className="nav-links">
        <li>
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/testimonials" onClick={closeMenu}>
            About us
          </Link>
        </li>
        <li>
          <Link to="/programs" onClick={closeMenu}>
            Programs
          </Link>
        </li>
        <li>
          <Link to="/contact" onClick={closeMenu}>
            Contact Us
          </Link>
        </li>
        <li> <button
          className="theme-toggle"
          onClick={toggleTheme}
          type="button"
          aria-label="Toggle theme"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button></li>
      </ul>

      {/* Right controls */}
      <div className="nav-actions">

        <Link to="/booking" className="booking-btn" onClick={closeMenu}>
          Book Now
        </Link>

        <button
          className="hamburger"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          type="button"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Overlay */}
      <div
        className={`mobile-overlay ${isOpen ? "active" : ""}`}
        onClick={closeMenu}
        role="button"
        aria-label="Close menu overlay"
        tabIndex={-1}
      />

      {/* Mobile menu */}
      <div className={`mobile-menu ${isOpen ? "active" : ""}`}>
        <Link to="/" onClick={closeMenu} style={linkStyle(0)}>
          Home
        </Link>
        <Link to="/testimonials" onClick={closeMenu} style={linkStyle(1)}>
          About Us
        </Link>
        <Link to="/programs" onClick={closeMenu} style={linkStyle(2)}>
          Programs
        </Link>
        <Link to="/contact" onClick={closeMenu} style={linkStyle(3)}>
          Contact Us
        </Link>
        <Link to="/booking" onClick={closeMenu} style={linkStyle(4)}>
          Book Us
        </Link>

      
        <button className="theme-toggle mobile" onClick={toggleTheme} type="button">
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
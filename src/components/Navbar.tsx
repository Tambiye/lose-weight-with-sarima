import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const [isOpen, setIsOpen] = useState(false);
  const [showBg, setShowBg] = useState(false);
  const [shrinkLogo, setShrinkLogo] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  // scroll logic
  useEffect(() => {
    const handleScroll = () => {
      if (isHome) {
        setShowBg(window.scrollY > 80);
      }
      setShrinkLogo(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  // lock scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  const bgColor = isHome ? "black" : "green";

  return (
    <nav className={`navbar ${showBg ? "navbar-bg" : ""} ${bgColor}`}>
      <div className={`logo ${shrinkLogo ? "shrink" : ""}`}>
       <h2 className="footer-logo">AMY<span className="highlight">RA</span></h2>
      </div>

      <div
        className={`hamburger ${isOpen ? "active" : ""}`}
        onClick={toggleMenu}
      >
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/testimonials">About us</Link></li>
        <li><Link to="/programs">Programs</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
      </ul>

      <Link to="/booking" className="booking-btn">
        Booking
      </Link> 

      <div className={`mobile-menu ${isOpen ? "slide-down" : ""}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/about" onClick={closeMenu}>Testimonials</Link>
        <Link to="/gallery" onClick={closeMenu}>Programs</Link>
        <Link to="/contact" onClick={closeMenu}>Contact Us</Link>

        <Link to="/booking" className="booking-btn mobile" onClick={closeMenu}>
          Booking
        </Link> 
      </div>
    </nav>
  );
}

export default Navbar;

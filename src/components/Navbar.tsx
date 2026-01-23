import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";


function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const [isOpen, setIsOpen] = useState(false);
  const [showBg, setShowBg] = useState(false);
  const [shrinkLogo, setShrinkLogo] = useState(false);

  const toggleMenu = () => setIsOpen(prev => !prev);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      if (isHome) {
        // Show background when scrolling past hero section (100vh)
        const heroHeight = window.innerHeight;
        setShowBg(window.scrollY > heroHeight);
      } else {
        // Other pages: always show background
        setShowBg(true);
      }
      setShrinkLogo(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

 

useEffect(() => {
  setIsOpen(false); // close menu on route change
  window.scrollTo(0, 0);
}, [location.pathname]);

useEffect(() => {
  setShowBg(!isHome);
  setShrinkLogo(!isHome);
}, [isHome]);

  return (
    <>
      <nav className={`navbar ${showBg ? "navbar-bg" : ""}`}>
        <div className={`logo ${shrinkLogo ? "shrink" : ""}`}>
          <h2 className="footer-logo">
            AMY<span className="highlight">RA</span>
          </h2>
        </div>

      
<button
  className="hamburger"
  onClick={toggleMenu}
  aria-label="Toggle menu"
>
  {isOpen ? <X size={28} /> : <Menu size={28} />}
</button>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/testimonials">About us</Link></li>
          <li><Link to="/programs">Programs</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>

        <Link to="/booking" className="booking-btn">
          Book Now
        </Link>
<div
  className={`mobile-overlay ${isOpen ? "active" : ""}`}
  onClick={closeMenu}
/>
      <div className={`mobile-menu ${isOpen ? "active" : ""}`}>
        
  <Link to="/" onClick={closeMenu} style={{ '--i': 0 } as React.CSSProperties}>Home</Link>
  <Link to="/testimonials" onClick={closeMenu} style={{ '--i': 1 } as React.CSSProperties}>About Us</Link>
  <Link to="/programs" onClick={closeMenu} style={{ '--i': 2 } as React.CSSProperties}>Programs</Link>
  <Link to="/contact" onClick={closeMenu} style={{ '--i': 3 } as React.CSSProperties}>Contact Us</Link>
  <Link to="/booking" onClick={closeMenu} style={{ '--i': 4 } as React.CSSProperties}>Book Us</Link>
</div>
      </nav>

     {/* <div className={`mobile-overlay ${isOpen ? "active" : ""}`} /> */}
    </>
  );
}

export default Navbar;

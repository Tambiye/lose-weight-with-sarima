
const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        {/* Brand Column */}
        <div className="footer-column brand-col">
          <h2 className="footer-logo">AMY<span className="highlight">RA</span></h2>
          <p className="footer-bio">
            Empowering you to achieve your fitness goals through structured, 
            sustainable, and professional online coaching. 
            Your transformation starts here.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="https://wa.me/2347036996389" aria-label="WhatsApp">WA</a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#programs">Programs</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#testimonials">Success Stories</a></li>
          </ul>
        </div>

        {/* Programs Column */}
        <div className="footer-column">
          <h3>Our Programs</h3>
          <ul>
            <li><a href="#programs">21 Days Full Body</a></li>
            <li><a href="#programs">4 Weeks Tummy Blast</a></li>
            <li><a href="#programs">Men's Strength Class</a></li>
            <li><a href="#programs">VIP Private Coaching</a></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="footer-column contact-col">
          <h3>Get In Touch</h3>
          <p>Questions? We're here to help.</p>
          <a href="https://wa.me/2347036996389" className="footer-contact-link">
             +234 703 699 6389
          </a>
          <p className="footer-email">support@uzosarahfit.com</p>
          <div className="payment-support">
            <span className="payment-tag">🇳🇬 First Bank Supported</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; {new Date().getFullYear()} Uzochukwu Sarah Samira. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
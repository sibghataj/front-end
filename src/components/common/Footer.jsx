import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPaperPlane,
} from "react-icons/fa";

/**
 * Footer.jsx — Bottom section on every page
 *
 * Folder: src/components/common/
 * Uses design tokens: heading-md, text-small, spacing xl/2xl, primary color
 */
const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer__inner page-container">
      <div className="site-footer__grid">
        {/* Brand + social */}
        <div>
          <div className="site-footer__brand">
            <div className="site-footer__logo">N</div>
            <h2 className="site-footer__brand-name">Nexora</h2>
          </div>
          <p className="site-footer__desc">
            Premium electronics, beauty products, and lifestyle essentials delivered to your doorstep.
          </p>
          <div className="site-footer__social">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
              <button key={i} type="button" className="site-footer__social-btn" aria-label="Social link">
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="site-footer__col-title">Quick Links</h3>
          <ul className="site-footer__links">
            {["Home", "About", "Categories", "Contact"].map((label) => (
              <li key={label}>
                <a href="/" className="site-footer__link">{label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="site-footer__col-title">Contact Info</h3>
          <div className="site-footer__contact">
            <p>+92 300 1234567</p>
            <p>support@nexora.com</p>
            <p>Main Boulevard, Lahore, Pakistan</p>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="site-footer__col-title">Subscribe Newsletter</h3>
          <p className="site-footer__newsletter-text">
            Get updates on latest products, offers and discounts.
          </p>
          <div className="site-footer__input-wrap">
            <input
              type="email"
              placeholder="Enter your email"
              className="site-footer__input"
            />
            <button type="button" className="site-footer__submit" aria-label="Subscribe">
              <FaPaperPlane size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="site-footer__copy">
        © {new Date().getFullYear()} Nexora Store. All Rights Reserved.
      </div>
    </div>
  </footer>
);

export default Footer;

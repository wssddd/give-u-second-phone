import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerGrid}>
          <div className={styles.footerColumn}>
            <h3>Shop</h3>
            <ul>
              <li><Link to="/products?brand=Apple">iPhone</Link></li>
              <li><Link to="/products?brand=Samsung">Samsung</Link></li>
              <li><Link to="/products?brand=Google">Google Pixel</Link></li>
              <li><Link to="/products">All Products</Link></li>
            </ul>
          </div>

          <div className={styles.footerColumn}>
            <h3>About</h3>
            <ul>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/about#quality">Quality Promise</Link></li>
              <li><Link to="/about#warranty">Warranty</Link></li>
              <li><Link to="/about#contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className={styles.footerColumn}>
            <h3>Support</h3>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#shipping">Shipping Info</a></li>
              <li><a href="#returns">Returns</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div className={styles.footerColumn}>
            <h3>Legal</h3>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#refund">Refund Policy</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © 2026 Give U Second. All rights reserved.
          </p>
          <div className={styles.footerLinks}>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#sitemap">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

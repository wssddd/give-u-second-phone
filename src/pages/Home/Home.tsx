import { Link } from 'react-router-dom';
import { products } from '../../services/mockData';
import { ProductCard } from '../../components/features';
import { Button } from '../../components/common';
import styles from './Home.module.css';

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
  </svg>
);

const TruckIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
  </svg>
);

const RefreshIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z" />
  </svg>
);

export function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <p className={styles.heroLabel}>Give Your Phone a Second Life</p>
        <h1 className={styles.heroTitle}>
          Premium Refurbished<br />Smartphones
        </h1>
        <p className={styles.heroSubtitle}>
          Save up to 50% on certified pre-owned devices. 
          Like new quality, guaranteed.
        </p>
        <div className={styles.heroActions}>
          <Link to="/products">
            <Button size="large">Shop Now</Button>
          </Link>
          <Link to="/about">
            <Button variant="secondary" size="large">Learn More</Button>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Featured Products</h2>
        <div className={styles.productGrid}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className={`${styles.section} ${styles.features}`}>
        <h2 className={styles.sectionTitle}>Why Choose Us</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <ShieldIcon />
            </div>
            <h3 className={styles.featureTitle}>Certified Quality</h3>
            <p className={styles.featureDescription}>
              Every device passes our 72-point inspection. 
              100% functional, like new condition.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <TruckIcon />
            </div>
            <h3 className={styles.featureTitle}>Free Shipping</h3>
            <p className={styles.featureDescription}>
              Free express shipping on all orders. 
              Delivered to your door in 2-3 business days.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <RefreshIcon />
            </div>
            <h3 className={styles.featureTitle}>30-Day Returns</h3>
            <p className={styles.featureDescription}>
              Not satisfied? Return within 30 days for a full refund. 
              No questions asked.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <h2 className={styles.ctaTitle}>Ready to Save?</h2>
        <p className={styles.ctaSubtitle}>
          Join thousands of happy customers who made the smart choice.
        </p>
        <Link to="/products">
          <Button size="large" className={styles.button}>
            Browse All Products
          </Button>
        </Link>
      </section>
    </div>
  );
}

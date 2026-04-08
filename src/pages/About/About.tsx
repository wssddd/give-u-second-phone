import { Link } from 'react-router-dom';
import { Button } from '../../components/common';
import styles from './About.module.css';

const ShieldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--color-green)">
    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
  </svg>
);

export function About() {
  return (
    <div className={styles.aboutPage}>
      <section className={styles.hero}>
        <h1 className={styles.title}>Our Story</h1>
        <p className={styles.subtitle}>
          Giving premium smartphones a second life while saving you money and reducing e-waste.
        </p>
      </section>

      <div className={styles.content}>
        <section className={styles.section} id="about">
          <h2 className={styles.sectionTitle}>Who We Are</h2>
          <p className={styles.sectionText}>
            Give U Second was founded with a simple mission: to make premium smartphones accessible to everyone while contributing to a more sustainable future. We believe that high-quality technology shouldn't come with an unsustainable price tag - either for your wallet or for our planet.
          </p>
          <p className={styles.sectionText}>
            Every device we sell has been carefully inspected, restored, and certified by our team of certified technicians. We reject devices that don't meet our rigorous standards, ensuring that every phone you receive is in exceptional condition.
          </p>
        </section>

        <section className={styles.section} id="quality">
          <h2 className={styles.sectionTitle}>Quality Promise</h2>
          <p className={styles.sectionText}>
            Our 72-point inspection process ensures every device meets our strict quality standards. From cosmetic appearance to internal components, we verify:
          </p>
          <p className={styles.sectionText}>
            • Full functionality of all features and buttons<br />
            • Battery health above 85% capacity<br />
            • pristine display with no dead pixels<br />
            • Clean IMEI and no blacklist status<br />
            • Original manufacturer parts (or better)
          </p>
        </section>

        {/* Stats */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <div className={styles.statValue}>50K+</div>
            <div className={styles.statLabel}>Phones Sold</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statValue}>98%</div>
            <div className={styles.statLabel}>Happy Customers</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statValue}>40%</div>
            <div className={styles.statLabel}>Average Savings</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statValue}>72</div>
            <div className={styles.statLabel}>Point Inspection</div>
          </div>
        </div>

        {/* Process */}
        <section className={styles.process}>
          <h2 className={styles.sectionTitle}>How It Works</h2>
          <div className={styles.processSteps}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <h3 className={styles.stepTitle}>Choose</h3>
              <p className={styles.stepDescription}>
                Browse our selection of certified pre-owned smartphones from top brands.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h3 className={styles.stepTitle}>Order</h3>
              <p className={styles.stepDescription}>
                Place your order and we'll prepare your device for fast, free shipping.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h3 className={styles.stepTitle}>Enjoy</h3>
              <p className={styles.stepDescription}>
                Receive your like-new phone and enjoy up to 50% savings with confidence.
              </p>
            </div>
          </div>
        </section>

        {/* Warranty */}
        <section className={styles.warranty} id="warranty">
          <h2 className={styles.warrantyTitle}>
            <ShieldIcon />
            Warranty & Returns
          </h2>
          <div className={styles.warrantyList}>
            <div className={styles.warrantyItem}>12-month comprehensive warranty on all devices</div>
            <div className={styles.warrantyItem}>30-day no-questions-asked return policy</div>
            <div className={styles.warrantyItem}>Free express shipping on all orders</div>
            <div className={styles.warrantyItem}>Dedicated customer support team</div>
            <div className={styles.warrantyItem}>Battery health guarantee (85%+)</div>
            <div className={styles.warrantyItem}>Price match guarantee</div>
          </div>
        </section>

        {/* Contact */}
        <section className={styles.contact} id="contact">
          <h2 className={styles.contactTitle}>Have Questions?</h2>
          <p className={styles.contactText}>
            Our support team is here to help you find the perfect device.
          </p>
          <Link to="/products">
            <Button>Start Shopping</Button>
          </Link>
        </section>
      </div>
    </div>
  );
}

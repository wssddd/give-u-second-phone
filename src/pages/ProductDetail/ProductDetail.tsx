import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { getProductById } from '../../services/mockData';
import { useCartStore } from '../../stores';
import styles from './ProductDetail.module.css';

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg className={`${styles.star} ${!filled ? styles.starEmpty : ''}`} viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const addItem = useCartStore((state) => state.addItem);
  const [isAdded, setIsAdded] = useState(false);

  const product = id ? getProductById(id) : undefined;

  if (!product) {
    return (
      <div className={styles.productDetail}>
        <div className={styles.container}>
          <h1>Product not found</h1>
          <Link to="/products">Back to Products</Link>
        </div>
      </div>
    );
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
  const savings = product.originalPrice - product.price;

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(<StarIcon key={i} filled={i <= Math.round(rating)} />);
    }
    return stars;
  };

  const handleAddToCart = () => {
    addItem(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className={styles.productDetail}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          <Link to={`/products?brand=${product.brand}`}>{product.brand}</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        {/* Main Content */}
        <div className={styles.content}>
          {/* Image */}
          <div className={styles.imageSection}>
            <img
              src={product.image}
              alt={product.name}
              className={styles.mainImage}
            />
            <span className={styles.conditionBadge}>{product.condition}</span>
          </div>

          {/* Info */}
          <div className={styles.infoSection}>
            <span className={styles.brand}>{product.brand}</span>
            <h1 className={styles.title}>{product.name}</h1>

            <div className={styles.rating}>
              <div className={styles.stars}>{renderStars(product.rating)}</div>
              <span className={styles.ratingText}>{product.rating}</span>
              <span className={styles.reviewCount}>
                ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Specs */}
            <div className={styles.specs}>
              <div className={styles.spec}>
                <div className={styles.specValue}>{product.storage}</div>
                <div className={styles.specLabel}>Storage</div>
              </div>
              <div className={styles.spec}>
                <div className={styles.specValue}>{product.color}</div>
                <div className={styles.specLabel}>Color</div>
              </div>
              <div className={styles.spec}>
                <div className={styles.specValue}>{product.releaseYear}</div>
                <div className={styles.specLabel}>Released</div>
              </div>
            </div>

            {/* Price */}
            <div className={styles.priceSection}>
              <div className={styles.priceRow}>
                <span className={styles.price}>${product.price}</span>
                <span className={styles.originalPrice}>${product.originalPrice}</span>
                <span className={styles.discount}>Save {discount}%</span>
              </div>
              <p className={styles.savings}>You save ${savings}</p>
            </div>

            {/* Description */}
            <p className={styles.description}>{product.description}</p>

            {/* Features */}
            <div className={styles.featuresList}>
              <h3 className={styles.featuresTitle}>Key Features</h3>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className={styles.actions}>
              <button
                className={styles.addToCartButton}
                onClick={handleAddToCart}
              >
                {isAdded ? 'Added to Cart ✓' : 'Add to Cart'}
              </button>
              <button className={styles.heartButton}>
                <HeartIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

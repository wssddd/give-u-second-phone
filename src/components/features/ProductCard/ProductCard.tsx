import { useNavigate } from 'react-router-dom';
import type { Product } from '../../../types';
import { useCartStore } from '../../../stores';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg className={`${styles.star} ${!filled ? styles.starEmpty : ''}`} viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(<StarIcon key={i} filled={i <= Math.round(rating)} />);
    }
    return stars;
  };

  return (
    <div className={styles.card} onClick={handleCardClick}>
      <div className={styles.imageContainer}>
        <img src={product.image} alt={product.name} className={styles.image} />
        <span className={styles.conditionBadge}>{product.condition}</span>
      </div>

      <div className={styles.content}>
        <span className={styles.brand}>{product.brand}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.specs}>
          {product.storage} · {product.color}
        </p>

        <div className={styles.rating}>
          <div className={styles.stars}>{renderStars(product.rating)}</div>
          <span className={styles.reviewCount}>({product.reviewCount})</span>
        </div>

        <div className={styles.priceContainer}>
          <span className={styles.price}>${product.price}</span>
          <span className={styles.originalPrice}>${product.originalPrice}</span>
          <span className={styles.discount}>-{discount}%</span>
        </div>

        <button className={styles.addButton} onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

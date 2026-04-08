import { Link } from 'react-router-dom';
import { useCartStore } from '../../stores';
import styles from './Cart.module.css';

export function Cart() {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const subtotal = totalPrice();
  const shipping = subtotal > 0 ? 0 : 0;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className={styles.cartPage}>
        <div className={styles.container}>
          <h1 className={styles.title}>Your Cart</h1>
          <div className={styles.emptyCart}>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any items yet.</p>
            <Link to="/products" className={styles.continueLink}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>Your Cart</h1>
        <div className={styles.content}>
          <div className={styles.items}>
            {items.map(({ product, quantity }) => (
              <div key={product.id} className={styles.item}>
                <img
                  src={product.image}
                  alt={product.name}
                  className={styles.itemImage}
                />
                <div className={styles.itemInfo}>
                  <span className={styles.itemBrand}>{product.brand}</span>
                  <h3 className={styles.itemName}>{product.name}</h3>
                  <p className={styles.itemSpecs}>
                    {product.storage} · {product.color} · {product.condition}
                  </p>
                  <div className={styles.itemActions}>
                    <div className={styles.quantity}>
                      <button
                        className={styles.quantityButton}
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                      >
                        -
                      </button>
                      <span className={styles.quantityValue}>{quantity}</span>
                      <button
                        className={styles.quantityButton}
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className={styles.removeButton}
                      onClick={() => removeItem(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className={styles.itemPrice}>
                  <span className={styles.price}>${product.price * quantity}</span>
                  {quantity > 1 && (
                    <span className={styles.originalPrice}>
                      ${product.originalPrice * quantity}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Estimated Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.total}`}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className={styles.checkoutButton}>
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

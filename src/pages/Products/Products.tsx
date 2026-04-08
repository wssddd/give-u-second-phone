import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../../services/mockData';
import { ProductCard } from '../../components/features';
import styles from './Products.module.css';

const BRANDS = ['All', 'Apple', 'Samsung', 'Google', 'OnePlus'];
const CONDITIONS = ['All', 'Like New', 'Excellent', 'Good', 'Fair'];
const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

export function Products() {
  const [searchParams] = useSearchParams();
  const brandParam = searchParams.get('brand');

  const [selectedBrand, setSelectedBrand] = useState(brandParam || 'All');
  const [selectedCondition, setSelectedCondition] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by brand
    if (selectedBrand !== 'All') {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    // Filter by condition
    if (selectedCondition !== 'All') {
      result = result.filter((p) => p.condition === selectedCondition);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Featured - keep original order
        break;
    }

    return result;
  }, [selectedBrand, selectedCondition, sortBy]);

  return (
    <div className={styles.productsPage}>
      <div className={styles.header}>
        <h1 className={styles.title}>All Products</h1>
        <p className={styles.subtitle}>
          {products.length} certified pre-owned smartphones
        </p>
      </div>

      <div className={styles.filters}>
        <div className={styles.filterContainer}>
          <div className={styles.filterGroup}>
            <span style={{ fontSize: '0.875rem', color: '#86868b' }}>Brand:</span>
            {BRANDS.map((brand) => (
              <button
                key={brand}
                className={`${styles.filterButton} ${
                  selectedBrand === brand ? styles.filterButtonActive : ''
                }`}
                onClick={() => setSelectedBrand(brand)}
              >
                {brand}
              </button>
            ))}
          </div>

          <select
            className={styles.sortSelect}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.filters} style={{ paddingTop: 0, borderTop: 'none' }}>
        <div className={styles.filterContainer}>
          <div className={styles.filterGroup}>
            <span style={{ fontSize: '0.875rem', color: '#86868b' }}>Condition:</span>
            {CONDITIONS.map((condition) => (
              <button
                key={condition}
                className={`${styles.filterButton} ${
                  selectedCondition === condition ? styles.filterButtonActive : ''
                }`}
                onClick={() => setSelectedCondition(condition)}
              >
                {condition}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.results}>
        <p className={styles.resultsCount}>
          Showing {filteredProducts.length} product
          {filteredProducts.length !== 1 ? 's' : ''}
        </p>

        <div className={styles.grid}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className={styles.emptyState}>
              <h3>No products found</h3>
              <p>Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

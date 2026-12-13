import { useMemo, useState } from 'react';
import { AlertCircle, RefreshCw, RotateCcw, SearchX } from 'lucide-react';
import { CATEGORY_OPTIONS, SORT_OPTIONS } from '../assets/storeConstants.js';
import ProductCard from '../components/ProductCard.jsx';
import ProductModal from '../components/ProductModal.jsx';

export default function StorePage({
  products,
  loading,
  error,
  searchQuery,
  selectedCategory,
  sortBy,
  onCategoryChange,
  onSortChange,
  onClearFilters,
  onRetryFetch,
}) {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (query) {
        const matchesName = product.title.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating-desc') {
      return [...filtered].sort((a, b) => b.rating.rate - a.rating.rate);
    }
    return filtered;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'all' || searchQuery.trim() !== '' || sortBy !== 'featured';

  return (
    <main className="container store-main">
      <section className="hero-banner">
        <div>
          <span className="hero-eyebrow">New Season Collection</span>
          <h1>Thoughtfully curated everyday essentials.</h1>
          <p>
            Explore live catalog items across electronics, fine jewelry, and modern apparel—with transparent pricing and instant cart updates.
          </p>
        </div>
        <div className="hero-perks">
          <div className="perk-box">
            <strong>Free Shipping</strong>
            <span>On orders over $100</span>
          </div>
          <div className="perk-box">
            <strong>Live Catalog</strong>
            <span>Synced via FakeStoreAPI</span>
          </div>
        </div>
      </section>

      <section className="filter-toolbar" aria-label="Product filters">
        <div className="category-pills" role="group" aria-label="Filter by category">
          {CATEGORY_OPTIONS.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`cat-pill ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => onCategoryChange(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="toolbar-right">
          {!loading && !error && (
            <span className="result-count">
              {visibleProducts.length} {visibleProducts.length === 1 ? 'item' : 'items'}
            </span>
          )}

          <select
            className="sort-select"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
            aria-label="Sort products"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onClearFilters}>
              <RotateCcw size={14} />
              Clear Filters
            </button>
          )}
        </div>
      </section>

      {error ? (
        <section className="state-card error" role="alert">
          <AlertCircle size={32} />
          <h2>Could not load storefront catalog</h2>
          <p>{error}</p>
          <button type="button" className="btn btn-primary" onClick={onRetryFetch}>
            <RefreshCw size={16} />
            Try Again
          </button>
        </section>
      ) : loading ? (
        <section className="product-grid" aria-busy="true" aria-label="Loading products">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="product-skeleton" />
          ))}
        </section>
      ) : visibleProducts.length === 0 ? (
        <section className="state-card">
          <SearchX size={34} />
          <h2>No matching products</h2>
          <p>
            No products matched your current category or search query. Clear filters to view the full catalog.
          </p>
          <button type="button" className="btn btn-primary" onClick={onClearFilters}>
            Clear All Filters
          </button>
        </section>
      ) : (
        <section className="product-grid" aria-label="Products catalog">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </section>
      )}

      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </main>
  );
}

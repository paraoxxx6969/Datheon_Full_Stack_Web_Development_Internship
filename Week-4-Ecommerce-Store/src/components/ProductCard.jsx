import { useState } from 'react';
import { Check, Eye, Plus, Star } from 'lucide-react';
import { CATEGORY_LABELS, formatCurrency } from '../assets/storeConstants.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const categoryLabel = CATEGORY_LABELS[product.category] || product.category;

  return (
    <article className="product-card">
      <div className="product-media">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          onClick={() => onQuickView(product)}
        />
        <button
          type="button"
          className="quick-view-pill"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.title}`}
        >
          <Eye size={14} />
          Quick View
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta-row">
          <span className="product-cat">{categoryLabel}</span>
          <span className="product-rating" aria-label={`Rated ${product.rating.rate} out of 5`}>
            <Star size={13} fill="#F59E0B" color="#F59E0B" />
            <span>{product.rating.rate.toFixed(1)}</span>
            <span className="rating-count">({product.rating.count})</span>
          </span>
        </div>

        <h3 className="product-title" title={product.title}>
          <button type="button" onClick={() => onQuickView(product)}>
            {product.title}
          </button>
        </h3>

        <p className="product-snippet">{product.description}</p>

        <div className="product-footer">
          <span className="product-price">{formatCurrency(product.price)}</span>

          <button
            type="button"
            className={`btn btn-sm ${justAdded ? 'btn-added' : 'btn-primary'}`}
            onClick={handleAdd}
          >
            {justAdded ? <Check size={15} /> : <Plus size={15} />}
            {justAdded ? 'Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}

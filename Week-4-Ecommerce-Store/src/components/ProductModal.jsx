import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { CATEGORY_LABELS, formatCurrency } from '../assets/storeConstants.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductModal({ product, onClose }) {
  const { addToCart, openDrawer } = useCart();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const categoryLabel = CATEGORY_LABELS[product.category] || product.category;

  const handleAddAndViewCart = () => {
    addToCart(product, quantity);
    onClose();
    openDrawer();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      onClick={onClose}
    >
      <div className="modal-card product-modal" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={19} />
        </button>

        <div className="product-modal-grid">
          <div className="product-modal-media">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="product-modal-info">
            <span className="product-cat">{categoryLabel}</span>
            <h2 id="product-detail-title" className="product-modal-title">
              {product.title}
            </h2>

            <div className="product-modal-rating">
              <Star size={16} fill="#F59E0B" color="#F59E0B" />
              <strong>{product.rating.rate.toFixed(1)}</strong>
              <span>({product.rating.count} customer reviews)</span>
            </div>

            <div className="product-modal-price">{formatCurrency(product.price)}</div>

            <p className="product-modal-desc">{product.description}</p>

            <div className="modal-qty-row">
              <div className="qty-stepper">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={handleAddAndViewCart}
              >
                <ShoppingBag size={16} />
                Add to Cart · {formatCurrency(product.price * quantity)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

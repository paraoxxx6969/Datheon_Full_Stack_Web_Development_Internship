import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, formatCurrency } from '../assets/storeConstants.js';
import { useCart } from '../context/CartContext.jsx';

export default function CartDrawer({ onProceedToCheckout }) {
  const {
    items,
    summary,
    isDrawerOpen,
    closeDrawer,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const shippingProgress = Math.min(100, (summary.subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="drawer-backdrop" onClick={closeDrawer}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-header">
          <div className="drawer-title-wrap">
            <ShoppingBag size={19} />
            <h2>Your Cart ({summary.itemCount})</h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={closeDrawer}
            aria-label="Close shopping cart"
          >
            <X size={19} />
          </button>
        </div>

        {items.length > 0 && (
          <div className="shipping-bar-box">
            <div className="shipping-bar-text">
              <Truck size={15} />
              {summary.freeShippingRemaining === 0 ? (
                <span>You unlocked <strong>free shipping</strong>!</span>
              ) : (
                <span>
                  Add <strong>{formatCurrency(summary.freeShippingRemaining)}</strong> more for free shipping
                </span>
              )}
            </div>
            <div className="shipping-track">
              <div className="shipping-fill" style={{ width: `${shippingProgress}%` }} />
            </div>
          </div>
        )}

        <div className="drawer-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={36} className="cart-empty-icon" />
              <h3>Your cart is empty</h3>
              <p>Browse our catalog and add items to review your order summary.</p>
              <button type="button" className="btn btn-primary" onClick={closeDrawer}>
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="cart-item-body">
                  <div className="cart-item-title">{item.title}</div>
                  <div className="cart-item-price">{formatCurrency(item.price)}</div>

                  <div className="cart-item-controls">
                    <div className="qty-stepper sm">
                      <button
                        type="button"
                        onClick={() => decrementQuantity(item.id)}
                        aria-label={`Decrease quantity of ${item.title}`}
                      >
                        <Minus size={13} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => incrementQuantity(item.id)}
                        aria-label={`Increase quantity of ${item.title}`}
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-item-btn"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.title} from cart`}
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatCurrency(summary.subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>{formatCurrency(summary.tax)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>
                {summary.shipping === 0 ? 'Free' : formatCurrency(summary.shipping)}
              </span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatCurrency(summary.total)}</span>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={() => {
                closeDrawer();
                onProceedToCheckout();
              }}
            >
              Proceed to Checkout
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

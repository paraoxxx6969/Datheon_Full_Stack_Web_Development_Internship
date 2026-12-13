import { useState } from 'react';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../assets/storeConstants.js';
import { useCart } from '../context/CartContext.jsx';

const INITIAL_CUSTOMER = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  notes: '',
};

function validateCustomerField(name, value) {
  const trimmed = value.trim();
  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Full name is required.';
      if (trimmed.length < 2) return 'Enter at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Email address is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'Enter a valid email address.';
      return '';
    case 'phone':
      if (!trimmed) return 'Phone number is required.';
      if (!/^[+\d\s()-]{7,20}$/.test(trimmed)) return 'Enter a valid phone number.';
      return '';
    case 'address':
      if (!trimmed) return 'Street address is required.';
      if (trimmed.length < 5) return 'Enter a complete street address.';
      return '';
    case 'city':
      if (!trimmed) return 'City is required.';
      return '';
    case 'postalCode':
      if (!trimmed) return 'Postal code is required.';
      if (trimmed.length < 3) return 'Enter a valid postal code.';
      return '';
    default:
      return '';
  }
}

export default function CheckoutPage({ onBackToStore }) {
  const { items, summary, clearCart } = useCart();
  const [customer, setCustomer] = useState(INITIAL_CUSTOMER);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateCustomerField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateCustomerField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const requiredKeys = ['fullName', 'email', 'phone', 'address', 'city', 'postalCode'];
    const nextErrors = {};

    requiredKeys.forEach((key) => {
      const err = validateCustomerField(key, customer[key]);
      if (err) nextErrors[key] = err;
    });

    setTouched({
      fullName: true,
      email: true,
      phone: true,
      address: true,
      city: true,
      postalCode: true,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || items.length === 0) return;

    const orderSnapshot = {
      orderId: `NL-${Math.floor(100000 + Math.random() * 900000)}`,
      placedAt: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customer: { ...customer },
      items: [...items],
      summary: { ...summary },
    };

    clearCart();
    setConfirmedOrder(orderSnapshot);
  };

  if (confirmedOrder) {
    return (
      <main className="container checkout-main">
        <section className="confirmation-card">
          <div className="confirm-badge">
            <CheckCircle2 size={38} />
          </div>
          <h1>Order Confirmed</h1>
          <p className="confirm-sub">
            Thank you, <strong>{confirmedOrder.customer.fullName}</strong>! Your simulated order{' '}
            <strong>{confirmedOrder.orderId}</strong> has been recorded on {confirmedOrder.placedAt}.
          </p>

          <div className="confirm-details">
            <div>
              <h3>Delivery Details</h3>
              <p>{confirmedOrder.customer.address}</p>
              <p>
                {confirmedOrder.customer.city}, {confirmedOrder.customer.postalCode}
              </p>
              <p>{confirmedOrder.customer.email}</p>
            </div>

            <div>
              <h3>Order Total</h3>
              <p className="confirm-total">{formatCurrency(confirmedOrder.summary.total)}</p>
              <p>{confirmedOrder.summary.itemCount} items · Simulated checkout</p>
            </div>
          </div>

          <button type="button" className="btn btn-primary" onClick={onBackToStore}>
            Continue Shopping
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="container checkout-main">
      <button type="button" className="back-link" onClick={onBackToStore}>
        <ArrowLeft size={16} />
        Back to Storefront
      </button>

      {items.length === 0 ? (
        <section className="state-card">
          <h2>Your cart is empty</h2>
          <p>Add at least one item to your cart before proceeding to checkout.</p>
          <button type="button" className="btn btn-primary" onClick={onBackToStore}>
            Browse Products
          </button>
        </section>
      ) : (
        <div className="checkout-grid">
          <form className="checkout-form" onSubmit={handleSubmit} noValidate>
            <div className="checkout-head">
              <h1>Simulated Checkout</h1>
              <div className="sim-notice">
                <ShieldCheck size={16} />
                <span>Demo checkout only — no payment or card information is collected.</span>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="field-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Aryan Rawat"
                  value={customer.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.fullName ? 'has-error' : ''}
                />
                {errors.fullName && <span className="error-text">{errors.fullName}</span>}
              </div>

              <div className="field-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={customer.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.email ? 'has-error' : ''}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>
            </div>

            <div className="form-grid-2">
              <div className="field-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={customer.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.phone ? 'has-error' : ''}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>

              <div className="field-group">
                <label htmlFor="postalCode">Postal Code *</label>
                <input
                  id="postalCode"
                  name="postalCode"
                  type="text"
                  placeholder="400001"
                  value={customer.postalCode}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.postalCode ? 'has-error' : ''}
                />
                {errors.postalCode && <span className="error-text">{errors.postalCode}</span>}
              </div>
            </div>

            <div className="form-grid-2">
              <div className="field-group">
                <label htmlFor="address">Street Address *</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  placeholder="221B Marine Drive"
                  value={customer.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.address ? 'has-error' : ''}
                />
                {errors.address && <span className="error-text">{errors.address}</span>}
              </div>

              <div className="field-group">
                <label htmlFor="city">City *</label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  placeholder="Mumbai"
                  value={customer.city}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.city ? 'has-error' : ''}
                />
                {errors.city && <span className="error-text">{errors.city}</span>}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="notes">Delivery Instructions (Optional)</label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                placeholder="Leave package at reception or call upon arrival..."
                value={customer.notes}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg">
              Place Simulated Order · {formatCurrency(summary.total)}
            </button>
          </form>

          <aside className="order-summary-card" aria-label="Order summary">
            <h2>Order Summary ({summary.itemCount})</h2>

            <div className="summary-items">
              {items.map((item) => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.title} />
                  <div className="summary-item-info">
                    <div className="summary-item-title">{item.title}</div>
                    <div className="summary-item-qty">Qty {item.quantity}</div>
                  </div>
                  <div className="summary-item-price">
                    {formatCurrency(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-totals">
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
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}

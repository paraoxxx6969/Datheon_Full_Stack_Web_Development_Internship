import { Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar({
  searchQuery,
  onSearchChange,
  showSearch = true,
  onNavigateHome,
}) {
  const { summary, openDrawer } = useCart();

  return (
    <header className="store-header">
      <div className="container header-inner">
        <button type="button" className="store-brand" onClick={onNavigateHome}>
          <span className="brand-mark">NG</span>
          <div className="brand-text">
            <span className="brand-name">Northloom Goods</span>
            <span className="brand-sub">Curated Essentials</span>
          </div>
        </button>

        {showSearch && (
          <div className="header-search">
            <Search size={17} className="search-icon" aria-hidden="true" />
            <input
              type="search"
              placeholder="Search electronics, jewelry, apparel..."
              aria-label="Search products by name"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear"
                onClick={() => onSearchChange('')}
                aria-label="Clear product search"
              >
                <X size={15} />
              </button>
            )}
          </div>
        )}

        <button
          type="button"
          className="cart-trigger"
          onClick={openDrawer}
          aria-label={`Open shopping cart with ${summary.itemCount} items`}
        >
          <ShoppingBag size={19} />
          <span className="cart-label">Cart</span>
          <span className="cart-badge">{summary.itemCount}</span>
        </button>
      </div>
    </header>
  );
}

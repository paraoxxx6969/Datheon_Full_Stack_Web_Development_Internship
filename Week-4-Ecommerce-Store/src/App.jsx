import { useCallback, useEffect, useState } from 'react';
import { CartProvider } from './context/CartContext.jsx';
import { fetchAllProducts } from './services/productService.js';
import Navbar from './components/Navbar.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Footer from './components/Footer.jsx';
import StorePage from './pages/StorePage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [view, setView] = useState('store');

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const items = await fetchAllProducts();
      setProducts(items);
    } catch (err) {
      setError(err.message || 'Unable to load storefront catalog.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('featured');
  };

  return (
    <CartProvider>
      <div className="store-shell">
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={(val) => {
            setSearchQuery(val);
            if (view !== 'store') setView('store');
          }}
          showSearch={view === 'store'}
          onNavigateHome={() => setView('store')}
        />

        {view === 'checkout' ? (
          <CheckoutPage onBackToStore={() => setView('store')} />
        ) : (
          <StorePage
            products={products}
            loading={loading}
            error={error}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            sortBy={sortBy}
            onCategoryChange={setSelectedCategory}
            onSortChange={setSortBy}
            onClearFilters={handleClearFilters}
            onRetryFetch={loadCatalog}
          />
        )}

        <CartDrawer onProceedToCheckout={() => setView('checkout')} />
        <Footer />
      </div>
    </CartProvider>
  );
}

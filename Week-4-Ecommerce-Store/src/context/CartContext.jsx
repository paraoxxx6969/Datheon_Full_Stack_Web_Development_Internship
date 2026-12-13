import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
  TAX_RATE,
} from '../assets/storeConstants.js';

const CART_STORAGE_KEY = 'northloom_cart_v1';

const CartContext = createContext(null);

function loadSavedCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.id !== 'undefined' &&
        typeof item.title === 'string' &&
        Number(item.price) >= 0 &&
        Number(item.quantity) > 0
    );
  } catch {
    return [];
  }
}

function roundCents(value) {
  return Math.round(value * 100) / 100;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadSavedCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [items]);

  const addToCart = useCallback((product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: Number(product.price),
          image: product.image,
          category: product.category,
          quantity,
        },
      ];
    });
  }, []);

  const incrementQuantity = useCallback((productId) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }, []);

  const decrementQuantity = useCallback((productId) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const summary = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = roundCents(
      items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    );
    const tax = roundCents(subtotal * TAX_RATE);
    const shipping =
      subtotal === 0
        ? 0
        : subtotal >= FREE_SHIPPING_THRESHOLD
          ? 0
          : STANDARD_SHIPPING_COST;
    const total = roundCents(subtotal + tax + shipping);
    const freeShippingRemaining =
      subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : roundCents(FREE_SHIPPING_THRESHOLD - subtotal);

    return {
      itemCount,
      subtotal,
      tax,
      shipping,
      total,
      freeShippingRemaining,
    };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      summary,
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addToCart,
      incrementQuantity,
      decrementQuantity,
      removeFromCart,
      clearCart,
    }),
    [
      items,
      summary,
      isDrawerOpen,
      addToCart,
      incrementQuantity,
      decrementQuantity,
      removeFromCart,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

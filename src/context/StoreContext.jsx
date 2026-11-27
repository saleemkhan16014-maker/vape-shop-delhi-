"use client";

import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
  useSyncExternalStore,
} from "react";

const StoreContext = createContext(null);

const CART_STORAGE_KEY = "vsd_cart_v1";
const WISHLIST_STORAGE_KEY = "vsd_wishlist_v1";
const STORAGE_EVENT = "vsd-storage-update";

function subscribeToStore(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function readRawStorage(key) {
  try {
    return localStorage.getItem(key) ?? "[]";
  } catch {
    return "[]";
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

function parseList(raw) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function StoreProvider({ children }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const rawCart = useSyncExternalStore(
    subscribeToStore,
    () => readRawStorage(CART_STORAGE_KEY),
    () => "[]"
  );

  const rawWishlist = useSyncExternalStore(
    subscribeToStore,
    () => readRawStorage(WISHLIST_STORAGE_KEY),
    () => "[]"
  );

  const cart = useMemo(() => parseList(rawCart), [rawCart]);
  const wishlist = useMemo(() => parseList(rawWishlist), [rawWishlist]);

  const addToCart = useCallback(
    (item, openDrawer = true) => {
      const current = parseList(readRawStorage(CART_STORAGE_KEY));
      const existing = current.find((p) => p.id === item.id);
      const next = existing
        ? current.map((p) =>
            p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
          )
        : [...current, { ...item, quantity: 1 }];
      writeStorage(CART_STORAGE_KEY, next);
      if (openDrawer) {
        setIsWishlistOpen(false);
        setIsCartOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback((id, delta) => {
    const current = parseList(readRawStorage(CART_STORAGE_KEY));
    const next = current
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + delta } : item
      )
      .filter((item) => item.quantity > 0);
    writeStorage(CART_STORAGE_KEY, next);
  }, []);

  const removeFromCart = useCallback((id) => {
    const current = parseList(readRawStorage(CART_STORAGE_KEY));
    writeStorage(
      CART_STORAGE_KEY,
      current.filter((item) => item.id !== id)
    );
  }, []);

  const clearCart = useCallback(() => {
    writeStorage(CART_STORAGE_KEY, []);
  }, []);

  const toggleWishlist = useCallback((item) => {
    const current = parseList(readRawStorage(WISHLIST_STORAGE_KEY));
    const exists = current.some((w) => w.id === item.id);
    const next = exists
      ? current.filter((w) => w.id !== item.id)
      : [...current, item];
    writeStorage(WISHLIST_STORAGE_KEY, next);
  }, []);

  const removeFromWishlist = useCallback((id) => {
    const current = parseList(readRawStorage(WISHLIST_STORAGE_KEY));
    writeStorage(
      WISHLIST_STORAGE_KEY,
      current.filter((item) => item.id !== id)
    );
  }, []);

  const isInWishlist = useCallback(
    (id) => wishlist.some((item) => item.id === id),
    [wishlist]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        wishlistCount: wishlist.length,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}

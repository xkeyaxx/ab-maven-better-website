'use client';
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/catalog";

export type CartLine = { product: Product; quantity: number };
type SiteContextType = {
  cart: CartLine[]; addToCart: (product: Product) => void; updateQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void; clearCart: () => void; cartCount: number;
};
const SiteContext = createContext<SiteContextType | null>(null);
export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  useEffect(() => {
    try { const saved = localStorage.getItem("abmaven-cart"); if (saved) setCart(JSON.parse(saved)); } catch {}
  }, []);
  useEffect(() => { localStorage.setItem("abmaven-cart", JSON.stringify(cart)); }, [cart]);
  const value = useMemo(() => ({
    cart,
    addToCart: (product: Product) => setCart(prev => {
      const found = prev.find(x => x.product.id === product.id);
      return found ? prev.map(x => x.product.id === product.id ? { ...x, quantity: x.quantity + 1 } : x) : [...prev, { product, quantity: 1 }];
    }),
    updateQty: (id: string, qty: number) => setCart(prev => qty < 1 ? prev.filter(x => x.product.id !== id) : prev.map(x => x.product.id === id ? { ...x, quantity: qty } : x)),
    removeFromCart: (id: string) => setCart(prev => prev.filter(x => x.product.id !== id)),
    clearCart: () => setCart([]),
    cartCount: cart.reduce((n, x) => n + x.quantity, 0)
  }), [cart]);
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}
export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
}

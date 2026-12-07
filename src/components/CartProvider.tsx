"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { CartItem, loadCart, saveCart } from "@/lib/site";

type CartCtx = {
  items: CartItem[];
  count: number;
  add: (slug: string, size: string, qty?: number) => void;
  remove: (slug: string, size: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  clear: () => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const Ctx = createContext<CartCtx>({
  items: [], count: 0, add: () => {}, remove: () => {}, setQty: () => {}, clear: () => {},
  drawerOpen: false, openDrawer: () => {}, closeDrawer: () => {},
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  useEffect(() => { setItems(loadCart()); }, []);
  useEffect(() => { saveCart(items); }, [items]);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const add = useCallback((slug: string, size: string, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.slug === slug && x.size === size);
      if (i >= 0) { const next = [...prev]; next[i] = { ...next[i], qty: next[i].qty + qty }; return next; }
      return [...prev, { slug, size, qty }];
    });
    setDrawerOpen(true);
  }, []);
  const remove = useCallback((slug: string, size: string) => {
    setItems((prev) => prev.filter((x) => !(x.slug === slug && x.size === size)));
  }, []);
  const setQty = useCallback((slug: string, size: string, qty: number) => {
    setItems((prev) => qty <= 0
      ? prev.filter((x) => !(x.slug === slug && x.size === size))
      : prev.map((x) => (x.slug === slug && x.size === size ? { ...x, qty } : x)));
  }, []);
  const clear = useCallback(() => setItems([]), []);
  const count = useMemo(() => items.reduce((s, x) => s + x.qty, 0), [items]);

  return (
    <Ctx.Provider value={{ items, count, add, remove, setQty, clear, drawerOpen, openDrawer, closeDrawer }}>
      {children}
    </Ctx.Provider>
  );
}

export const useCart = () => useContext(Ctx);

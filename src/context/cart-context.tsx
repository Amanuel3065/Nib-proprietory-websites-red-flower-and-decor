"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { cartLineId, type PackagingKind } from "@/lib/packaging";

export type CartItem = {
  lineId: string;
  productId: string;
  packaging: PackagingKind;
  name: string;
  priceCents: number;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity" | "lineId"> & { quantity?: number }) => void;
  setQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clear: () => void;
  itemCount: number;
  subtotalMinor: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "velvet-bloom-cart";

function normalizeCartItem(raw: Record<string, unknown>): CartItem | null {
  if (typeof raw.productId !== "string" || typeof raw.priceCents !== "number") return null;
  const packaging: PackagingKind = raw.packaging === "nova" ? "nova" : "standard";
  const quantity =
    typeof raw.quantity === "number" && Number.isFinite(raw.quantity) ? Math.floor(raw.quantity) : 1;
  const name = typeof raw.name === "string" ? raw.name : "";
  const lineId =
    typeof raw.lineId === "string" ? raw.lineId : cartLineId(raw.productId, packaging);
  return {
    lineId,
    productId: raw.productId,
    packaging,
    name,
    priceCents: raw.priceCents,
    quantity: quantity > 0 ? quantity : 1,
  };
}

function loadInitial(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((x) => (x && typeof x === "object" ? normalizeCartItem(x as Record<string, unknown>) : null))
      .filter((x): x is CartItem => x !== null);
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      setItems(loadInitial());
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = useCallback((item: Omit<CartItem, "quantity" | "lineId"> & { quantity?: number }) => {
    const q = item.quantity ?? 1;
    const lineId = cartLineId(item.productId, item.packaging);
    setItems((prev) => {
      const idx = prev.findIndex((x) => x.lineId === lineId);
      if (idx === -1) {
        return [
          ...prev,
          {
            lineId,
            productId: item.productId,
            packaging: item.packaging,
            name: item.name,
            priceCents: item.priceCents,
            quantity: q,
          },
        ];
      }
      const next = [...prev];
      next[idx] = {
        ...next[idx],
        quantity: next[idx].quantity + q,
        priceCents: item.priceCents,
        name: item.name,
      };
      return next;
    });
  }, []);

  const setQuantity = useCallback((lineId: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) return prev.filter((x) => x.lineId !== lineId);
      return prev.map((x) => (x.lineId === lineId ? { ...x, quantity } : x));
    });
  }, []);

  const removeItem = useCallback((lineId: string) => {
    setItems((prev) => prev.filter((x) => x.lineId !== lineId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((s, i) => s + i.quantity, 0);
    const subtotalMinor = items.reduce((s, i) => s + i.priceCents * i.quantity, 0);
    return {
      items,
      addItem,
      setQuantity,
      removeItem,
      clear,
      itemCount,
      subtotalMinor,
    };
  }, [items, addItem, setQuantity, removeItem, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = { slug: string; qty: number };

type CartCtx = {
  lines: CartLine[];
  count: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  ready: boolean;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "poppy-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, ready]);

  const value = useMemo<CartCtx>(
    () => ({
      lines,
      ready,
      count: lines.reduce((n, l) => n + l.qty, 0),
      add: (slug, qty = 1) =>
        setLines((ls) => {
          const hit = ls.find((l) => l.slug === slug);
          return hit
            ? ls.map((l) => (l.slug === slug ? { ...l, qty: Math.min(99, l.qty + qty) } : l))
            : [...ls, { slug, qty }];
        }),
      setQty: (slug, qty) =>
        setLines((ls) =>
          qty <= 0 ? ls.filter((l) => l.slug !== slug) : ls.map((l) => (l.slug === slug ? { ...l, qty: Math.min(99, qty) } : l)),
        ),
      remove: (slug) => setLines((ls) => ls.filter((l) => l.slug !== slug)),
      clear: () => setLines([]),
    }),
    [lines, ready],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}

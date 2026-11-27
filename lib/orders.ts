import { getProduct } from "./catalog";

export type OrderLine = { slug: string; name: string; type: string; qty: number; price: number };
export type Order = {
  id: string;
  createdAt: string;
  email?: string;
  lines: OrderLine[];
  subtotal: number;
  delivery: number;
  total: number;
  method: "delivery" | "collect";
};

export const FREE_DELIVERY_OVER = 75;

export function deliveryFee(subtotal: number, method: "delivery" | "collect") {
  if (method === "collect") return 3;
  return subtotal >= FREE_DELIVERY_OVER ? 0 : 5;
}

/** Re-prices a cart from the server-side catalogue so clients can't tamper with prices. */
export function priceCart(input: { slug: string; qty: number }[]) {
  const lines: OrderLine[] = [];
  for (const { slug, qty } of input) {
    const p = getProduct(slug);
    const q = Math.floor(Number(qty));
    if (!p || !Number.isFinite(q) || q < 1 || q > 99) continue;
    lines.push({ slug, name: p.name, type: p.type, qty: q, price: p.price });
  }
  const subtotal = Math.round(lines.reduce((s, l) => s + l.price * l.qty, 0) * 100) / 100;
  return { lines, subtotal };
}

export const ordersKey = (sub: string) => `poppy-orders-${sub}`;

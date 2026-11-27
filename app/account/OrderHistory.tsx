"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/catalog";
import { ordersKey, type Order } from "@/lib/orders";

export default function OrderHistory({ sub }: { sub: string }) {
  const [orders, setOrders] = useState<Order[] | null>(null);
  useEffect(() => {
    try {
      setOrders(JSON.parse(localStorage.getItem(ordersKey(sub)) ?? "[]"));
    } catch {
      setOrders([]);
    }
  }, [sub]);

  if (!orders) return null;
  if (!orders.length)
    return (
      <div className="panel empty">
        <p>You haven’t placed any orders yet.</p>
        <Link href="/products" className="btn btn-primary">Start shopping</Link>
      </div>
    );

  return (
    <div className="orders">
      {orders.map((o) => (
        <Link key={o.id} href={`/order/${o.id}`} className="panel order-row">
          <div>
            <strong>{o.id}</strong>
            <p className="muted small">{new Date(o.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {o.lines.reduce((n, l) => n + l.qty, 0)} items · {o.method === "collect" ? "Click & collect" : "Home delivery"}</p>
          </div>
          <span className="pill pill-ok">Processing</span>
          <strong>{formatPrice(o.total)}</strong>
        </Link>
      ))}
    </div>
  );
}

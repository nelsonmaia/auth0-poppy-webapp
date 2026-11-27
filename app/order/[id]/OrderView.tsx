"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/catalog";
import { ordersKey, type Order } from "@/lib/orders";

export default function OrderView({ id, sub, firstName }: { id: string; sub: string; firstName: string }) {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    try {
      const all: Order[] = JSON.parse(localStorage.getItem(ordersKey(sub)) ?? "[]");
      setOrder(all.find((o) => o.id === id) ?? null);
    } catch {
      setOrder(null);
    }
  }, [id, sub]);

  if (order === undefined) return <div className="wrap section" />;
  if (order === null)
    return (
      <div className="wrap section">
        <h1 className="page-title">Order not found</h1>
        <Link href="/account" className="btn btn-primary">Go to my account</Link>
      </div>
    );

  return (
    <div className="wrap section narrow">
      <div className="confirm">
        <div className="confirm-icon" aria-hidden>✓</div>
        <h1 className="page-title">Tack, {firstName.split(" ")[0]}! Your order is confirmed</h1>
        <p className="muted">Order <strong>{order.id}</strong> · confirmation sent to {order.email}</p>
      </div>
      <div className="panel">
        {order.lines.map((l) => (
          <div key={l.slug} className="sum-row"><span>{l.qty} × {l.name} <span className="muted">{l.type}</span></span><span>{formatPrice(l.qty * l.price)}</span></div>
        ))}
        <hr />
        <div className="sum-row"><span>{order.method === "collect" ? "Click & collect" : "Delivery"}</span><span>{order.delivery ? formatPrice(order.delivery) : "Free"}</span></div>
        <div className="sum-row sum-total"><span>Total paid</span><span>{formatPrice(order.total)}</span></div>
      </div>
      <div className="hero-cta">
        <Link href="/account" className="btn btn-dark">View my orders</Link>
        <Link href="/products" className="btn btn-ghost">Keep shopping</Link>
      </div>
    </div>
  );
}

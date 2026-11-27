"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/catalog";
import { deliveryFee, ordersKey, priceCart, type Order } from "@/lib/orders";

type U = { sub: string; name: string; email: string };

export default function CheckoutForm({ user }: { user: U }) {
  const { lines, clear, ready } = useCart();
  const router = useRouter();
  const [method, setMethod] = useState<"delivery" | "collect">("delivery");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { lines: priced, subtotal } = priceCart(lines);
  const fee = deliveryFee(subtotal, method);

  if (ready && !priced.length) {
    return (
      <div className="wrap section">
        <h1 className="page-title">Nothing to check out</h1>
        <Link href="/products" className="btn btn-primary">Browse products</Link>
      </div>
    );
  }

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lines, method }),
      });
      if (res.status === 401) {
        window.location.href = "/auth/login?returnTo=/checkout";
        return;
      }
      if (!res.ok) throw new Error("Order failed");
      const { order } = (await res.json()) as { order: Order };
      try {
        const k = ordersKey(user.sub);
        const prev = JSON.parse(localStorage.getItem(k) ?? "[]");
        localStorage.setItem(k, JSON.stringify([order, ...prev].slice(0, 20)));
      } catch {}
      clear();
      router.push(`/order/${order.id}`);
    } catch {
      setError("Something went wrong placing your order. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="wrap section">
      <h1 className="page-title">Checkout</h1>
      <form className="cart-layout" onSubmit={placeOrder}>
        <div className="checkout-steps">
          <fieldset className="panel">
            <legend>1. Contact</legend>
            <p className="muted small">Signed in with Auth0 as</p>
            <p><strong>{user.name}</strong><br />{user.email}</p>
          </fieldset>

          <fieldset className="panel">
            <legend>2. How would you like to receive your order?</legend>
            <label className={`option ${method === "delivery" ? "option-on" : ""}`}>
              <input type="radio" name="method" checked={method === "delivery"} onChange={() => setMethod("delivery")} />
              <span><strong>Home delivery</strong><br /><span className="muted small">2–5 working days · {subtotal >= 75 ? "Free" : "£5.00"}</span></span>
            </label>
            <label className={`option ${method === "collect" ? "option-on" : ""}`}>
              <input type="radio" name="method" checked={method === "collect"} onChange={() => setMethod("collect")} />
              <span><strong>Click &amp; collect</strong><br /><span className="muted small">Ready in 2 hours · £3.00</span></span>
            </label>
          </fieldset>

          {method === "delivery" && (
            <fieldset className="panel">
              <legend>3. Delivery address</legend>
              <div className="form-grid">
                <label>Full name<input required defaultValue={user.name} autoComplete="name" /></label>
                <label>Postcode<input required autoComplete="postal-code" /></label>
                <label className="span2">Address<input required autoComplete="street-address" /></label>
                <label>Town / City<input required autoComplete="address-level2" /></label>
                <label>Phone<input type="tel" autoComplete="tel" /></label>
              </div>
            </fieldset>
          )}

          <fieldset className="panel">
            <legend>{method === "delivery" ? "4" : "3"}. Payment</legend>
            <p className="muted small">This is a demo store — no card is charged.</p>
            <div className="form-grid">
              <label className="span2">Card number<input inputMode="numeric" placeholder="4242 4242 4242 4242" /></label>
              <label>Expiry<input placeholder="MM/YY" /></label>
              <label>CVC<input placeholder="123" /></label>
            </div>
          </fieldset>
        </div>

        <aside className="summary">
          <h2>Order summary</h2>
          {priced.map((l) => (
            <div key={l.slug} className="sum-row small"><span>{l.qty} × {l.name}</span><span>{formatPrice(l.qty * l.price)}</span></div>
          ))}
          <hr />
          <div className="sum-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="sum-row"><span>{method === "collect" ? "Click & collect" : "Delivery"}</span><span>{fee ? formatPrice(fee) : "Free"}</span></div>
          <div className="sum-row sum-total"><span>Total</span><span>{formatPrice(subtotal + fee)}</span></div>
          {error && <p className="note note-err">{error}</p>}
          <button className="btn btn-primary btn-lg block" disabled={busy || !ready}>
            {busy ? "Placing order…" : `Pay ${formatPrice(subtotal + fee)}`}
          </button>
        </aside>
      </form>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import ProductArt from "@/components/ProductArt";
import { formatPrice, getCategory, getProduct } from "@/lib/catalog";
import { FREE_DELIVERY_OVER, priceCart } from "@/lib/orders";

export default function CartView({ signedIn, agentGuest = false }: { signedIn: boolean; agentGuest?: boolean }) {
  const { lines, setQty, remove, ready } = useCart();
  const { subtotal } = priceCart(lines);
  const toFree = FREE_DELIVERY_OVER - subtotal;

  if (!ready) return <div className="wrap section"><h1 className="page-title">Shopping bag</h1></div>;

  if (!lines.length) {
    return (
      <div className="wrap section">
        <h1 className="page-title">Your shopping bag is empty</h1>
        <p className="muted">When you add products to your bag, they’ll appear here.</p>
        <Link href="/products" className="btn btn-primary btn-lg">Start shopping</Link>
      </div>
    );
  }

  return (
    <div className="wrap section">
      <h1 className="page-title">Shopping bag</h1>
      <div className="cart-layout">
        <ul className="cart-lines">
          {lines.map((l) => {
            const p = getProduct(l.slug);
            if (!p) return null;
            return (
              <li key={l.slug} className="cart-line">
                <Link href={`/products/${p.slug}`} className="cart-thumb">
                  <ProductArt category={p.category} colour={p.swatch} bg={getCategory(p.category)?.tint} label={p.name} />
                </Link>
                <div className="cart-info">
                  <Link href={`/products/${p.slug}`} className="card-name">{p.name}</Link>
                  <p className="card-type">{p.type}, {p.colour.toLowerCase()}</p>
                  <p className="muted small">{p.dimensions}</p>
                  <div className="cart-controls">
                    <div className="qty">
                      <button onClick={() => setQty(l.slug, l.qty - 1)} aria-label={`Decrease ${p.name}`}>−</button>
                      <span>{l.qty}</span>
                      <button onClick={() => setQty(l.slug, l.qty + 1)} aria-label={`Increase ${p.name}`}>+</button>
                    </div>
                    <button className="link-btn" onClick={() => remove(l.slug)}>Remove</button>
                  </div>
                </div>
                <p className="price">{formatPrice(p.price * l.qty)}</p>
              </li>
            );
          })}
        </ul>
        <aside className="summary">
          <h2>Order summary</h2>
          <div className="sum-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="sum-row muted"><span>Delivery</span><span>Calculated at checkout</span></div>
          {toFree > 0 ? (
            <p className="note">Spend {formatPrice(toFree)} more for free delivery.</p>
          ) : (
            <p className="note note-ok">You’ve unlocked free delivery 🎉</p>
          )}
          <div className="sum-row sum-total"><span>Total</span><span>{formatPrice(subtotal)}</span></div>
          {signedIn ? (
            <Link href="/checkout" className="btn btn-primary btn-lg block">Continue to checkout</Link>
          ) : agentGuest ? (
            <p className="note">Your agent is shopping as a guest. Ask it to sign you in to Poppy Home, then check out.</p>
          ) : (
            <>
              <a href="/auth/login?returnTo=/checkout" className="btn btn-primary btn-lg block">Log in to check out</a>
              <p className="muted small center">New here? <a href="/auth/login?screen_hint=signup&returnTo=/checkout">Create an account</a></p>
            </>
          )}
          <p className="muted small center">🔒 Secure sign-in powered by Auth0</p>
        </aside>
      </div>
    </div>
  );
}

import Link from "next/link";
import { categories } from "@/lib/catalog";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p className="muted">Affordable, well-made things for everyday living. Designed for small homes and big ideas.</p>
        </div>
        <div>
          <h4>Shop</h4>
          {categories.slice(0, 5).map((c) => (
            <Link key={c.id} href={`/products?category=${c.id}`}>{c.name}</Link>
          ))}
        </div>
        <div>
          <h4>Help</h4>
          <Link href="/account">My account</Link>
          <Link href="/cart">Shopping bag</Link>
          <span>Delivery &amp; returns</span>
          <span>Assembly service</span>
        </div>
        <div>
          <h4>Poppy Family</h4>
          <p className="muted">Members get exclusive prices, a free coffee in store and 90 days of price protection.</p>
          <a href="/auth/login?screen_hint=signup" className="btn btn-outline-light">Join for free</a>
        </div>
      </div>
      <div className="wrap footer-base">© {new Date().getFullYear()} Poppy Home · Demo store — no real orders are placed.</div>
    </footer>
  );
}

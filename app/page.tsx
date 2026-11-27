import Link from "next/link";
import { categories, products } from "@/lib/catalog";
import { auth0 } from "@/lib/auth0";
import ProductCard from "@/components/ProductCard";
import ProductArt from "@/components/ProductArt";

export default async function Home() {
  const session = await auth0.getSession();
  const deals = products.filter((p) => p.oldPrice);
  const newIn = products.filter((p) => p.isNew);
  const popular = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 8);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">The autumn collection</p>
            <h1>Make room for slow evenings</h1>
            <p className="lead">Soft sofas, warm light and woollen throws — everything you need to get cosy, at prices that leave room for cake.</p>
            <div className="hero-cta">
              <Link href="/products?category=sofas" className="btn btn-primary btn-lg">Shop sofas</Link>
              <Link href="/products?deals=1" className="btn btn-ghost btn-lg">See offers</Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden>
            <div className="hero-tile t1" style={{ background: "#e9e2d6" }}><ProductArt category="sofas" colour="#5f7a5a" bg="#e9e2d6" label="" /></div>
            <div className="hero-tile t2" style={{ background: "#2f3b33" }}><ProductArt category="lighting" colour="#f6f0e2" bg="#2f3b33" label="" /></div>
            <div className="hero-tile t3" style={{ background: "#dbe8dc" }}><ProductArt category="plants" colour="#c06a45" bg="#dbe8dc" label="" /></div>
          </div>
        </div>
      </section>

      {!session && (
        <section className="wrap family-banner">
          <div>
            <strong>Join Poppy Family</strong> — member prices, order tracking and a faster checkout.
          </div>
          <a href="/auth/login?screen_hint=signup" className="btn btn-dark">Sign up free</a>
        </section>
      )}

      <section className="wrap section">
        <h2>Shop by category</h2>
        <div className="cat-rail">
          {categories.map((c) => {
            const sample = products.find((p) => p.category === c.id)!;
            return (
              <Link key={c.id} href={`/products?category=${c.id}`} className="cat-tile">
                <div className="cat-tile-art"><ProductArt category={c.id} colour={sample.swatch} bg={c.tint} label={c.name} /></div>
                <span>{c.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Lower prices</h2>
          <Link href="/products?deals=1" className="link-arrow">See all offers →</Link>
        </div>
        <div className="grid">{deals.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      </section>

      <section className="wrap promo-row">
        <Link href="/products?category=storage" className="promo promo-green">
          <p className="eyebrow">Get organised</p>
          <h3>Storage that grows with you</h3>
          <span className="link-arrow">Explore storage →</span>
        </Link>
        <Link href="/products?category=beds" className="promo promo-sand">
          <p className="eyebrow">Sleep week</p>
          <h3>Up to 15% off mattresses</h3>
          <span className="link-arrow">Shop the bedroom →</span>
        </Link>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>New in</h2>
          <Link href="/products" className="link-arrow">Browse everything →</Link>
        </div>
        <div className="grid">{newIn.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      </section>

      <section className="wrap section">
        <h2>Customer favourites</h2>
        <div className="grid">{popular.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      </section>
    </>
  );
}

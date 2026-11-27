import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getCategory, getProduct, products } from "@/lib/catalog";
import ProductArt from "@/components/ProductArt";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import Stars from "@/components/Stars";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  return { title: p ? `${p.name} ${p.type} — Poppy Home` : "Not found" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const cat = getCategory(p.category)!;
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);

  return (
    <div className="wrap section">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href={`/products?category=${cat.id}`}>{cat.name}</Link> / <span>{p.name}</span>
      </nav>
      <div className="pdp">
        <div className="pdp-media">
          <ProductArt category={p.category} colour={p.swatch} bg={cat.tint} label={`${p.name} ${p.type}`} />
        </div>
        <div className="pdp-info">
          {p.isNew && <span className="tag tag-new static">New</span>}
          <h1 className="pdp-name">{p.name}</h1>
          <p className="pdp-type">{p.type}, {p.colour.toLowerCase()}</p>
          <p className={`price price-xl ${p.oldPrice ? "price-deal" : ""}`}>{formatPrice(p.price)}</p>
          {p.oldPrice && <p className="old-price">Previous price {formatPrice(p.oldPrice)}</p>}
          <Stars rating={p.rating} reviews={p.reviews} />
          <p className="pdp-desc">{p.description}</p>

          <div className="swatch-row">
            <span className="swatch" style={{ background: p.swatch }} aria-hidden /> Colour: <strong>{p.colour}</strong>
          </div>

          <AddToCart slug={p.slug} />

          <ul className="perks">
            <li><strong>Delivery</strong> — available, from £5. Free over £75.</li>
            <li><strong>Click &amp; collect</strong> — ready in 2 hours at most stores.</li>
            <li><strong>Returns</strong> — changed your mind? You have 365 days.</li>
          </ul>

          <details className="spec" open>
            <summary>Measurements</summary>
            <p>{p.dimensions}</p>
          </details>
          <details className="spec">
            <summary>Materials &amp; care</summary>
            <p>Designed to last. Wipe clean with a damp cloth; covers and textiles can be machine washed at 40°C.</p>
          </details>
          <p className="muted small">Article no. {p.slug.length.toString().padStart(3, "0")}.{(p.price * 7).toFixed(0).padStart(3, "0")}.{p.reviews.toString().slice(-2).padStart(2, "0")}</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <h2>More in {cat.name.toLowerCase()}</h2>
          <div className="grid">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
        </section>
      )}
    </div>
  );
}

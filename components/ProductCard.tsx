import Link from "next/link";
import { formatPrice, getCategory, type Product } from "@/lib/catalog";
import ProductArt from "./ProductArt";
import AddToCart from "./AddToCart";
import Stars from "./Stars";

export default function ProductCard({ p }: { p: Product }) {
  const tint = getCategory(p.category)?.tint;
  return (
    <article className="card">
      <Link href={`/products/${p.slug}`} className="card-link">
        <div className="card-media">
          <ProductArt category={p.category} colour={p.swatch} bg={tint} label={`${p.name} ${p.type}`} />
          {p.isNew && <span className="tag tag-new">New</span>}
          {p.oldPrice && <span className="tag tag-deal">Lower price</span>}
        </div>
        <h3 className="card-name">{p.name}</h3>
        <p className="card-type">{p.type}, {p.colour.toLowerCase()}</p>
        <p className={`price ${p.oldPrice ? "price-deal" : ""}`}>{formatPrice(p.price)}</p>
        {p.oldPrice && <p className="old-price">Was {formatPrice(p.oldPrice)}</p>}
        <Stars rating={p.rating} reviews={p.reviews} />
      </Link>
      <div className="card-actions">
        <AddToCart slug={p.slug} compact />
      </div>
    </article>
  );
}

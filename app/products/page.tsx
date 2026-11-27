import Link from "next/link";
import { categories, getCategory, products } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";

type SP = Promise<{ category?: string; q?: string; sort?: string; deals?: string }>;

export default async function ProductsPage({ searchParams }: { searchParams: SP }) {
  const { category, q, sort = "popular", deals } = await searchParams;
  const cat = category ? getCategory(category) : undefined;
  const term = q?.trim().toLowerCase();

  let list = products.filter(
    (p) =>
      (!cat || p.category === cat.id) &&
      (!deals || p.oldPrice) &&
      (!term || [p.name, p.type, p.colour, p.category].some((s) => s.toLowerCase().includes(term))),
  );
  list = [...list].sort((a, b) =>
    sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : sort === "rating" ? b.rating - a.rating : b.reviews - a.reviews,
  );

  const title = term ? `Results for “${q}”` : deals ? "Lower prices" : cat ? cat.name : "All products";
  const qs = (extra: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const merged = { category, q, sort, deals, ...extra };
    Object.entries(merged).forEach(([k, v]) => v && p.set(k, v));
    return `/products?${p}`;
  };

  return (
    <div className="wrap section">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <span>{title}</span>
      </nav>
      <h1 className="page-title">{title}</h1>
      {cat && <p className="muted">{cat.blurb}</p>}

      <div className="chips" role="list">
        <Link role="listitem" href={qs({ category: undefined })} className={`chip ${!cat ? "chip-on" : ""}`}>All</Link>
        {categories.map((c) => (
          <Link role="listitem" key={c.id} href={qs({ category: c.id })} className={`chip ${cat?.id === c.id ? "chip-on" : ""}`}>{c.name}</Link>
        ))}
      </div>

      <div className="toolbar">
        <span className="muted">{list.length} {list.length === 1 ? "product" : "products"}</span>
        <div className="sort">
          Sort:
          {[
            ["popular", "Most popular"],
            ["price-asc", "Price: low to high"],
            ["price-desc", "Price: high to low"],
            ["rating", "Top rated"],
          ].map(([k, label]) => (
            <Link key={k} href={qs({ sort: k })} className={sort === k ? "sort-on" : ""}>{label}</Link>
          ))}
        </div>
      </div>

      {list.length ? (
        <div className="grid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      ) : (
        <div className="empty">
          <p>No products match that search.</p>
          <Link href="/products" className="btn btn-primary">See all products</Link>
        </div>
      )}
    </div>
  );
}

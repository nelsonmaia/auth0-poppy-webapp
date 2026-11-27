import type { Product } from "./catalog";

export function toApiProduct(p: Product) {
  return {
    slug: p.slug, name: p.name, type: p.type, category: p.category, colour: p.colour,
    price: { amount: p.price, currency: "GBP" },
    ...(p.oldPrice ? { previous_price: { amount: p.oldPrice, currency: "GBP" } } : {}),
    rating: p.rating, reviews: p.reviews, dimensions: p.dimensions, description: p.description,
    url: `https://poppy-home.vercel.app/products/${p.slug}`,
  };
}

import { agentRoute, json } from "@/lib/agent-api";
import { categories, products } from "@/lib/catalog";
import { toApiProduct } from "@/lib/api-product";

// Signed out is fine: browsing needs no account.
export const GET = agentRoute({}, (req) => {
  const u = new URL(req.url);
  const q = u.searchParams.get("q")?.trim().toLowerCase();
  const category = u.searchParams.get("category");
  const onSale = u.searchParams.get("on_sale") === "true";
  const items = products
    .filter((p) => (!category || p.category === category) && (!onSale || p.oldPrice) &&
      (!q || [p.name, p.type, p.colour, p.category].some((s) => s.toLowerCase().includes(q))))
    .map(toApiProduct);
  return json({ categories: categories.map(({ id, name }) => ({ id, name })), products: items });
});

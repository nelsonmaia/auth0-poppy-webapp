import { agentRoute, json } from "@/lib/agent-api";
import { deliveryFee, priceCart } from "@/lib/orders";

// Placing an order needs the customer's account and the orders:write scope.
export const POST = agentRoute({ scopes: ["orders:write"] }, async (req, { account, poppy }) => {
  const body = await req.json().catch(() => null);
  const method = body?.method === "collect" ? "collect" : "delivery";
  const { lines, subtotal } = priceCart(Array.isArray(body?.lines) ? body.lines.slice(0, 50) : []);
  if (!lines.length) return json({ error: "empty_basket" }, 400);
  const delivery = deliveryFee(subtotal, method);
  const order = {
    id: `PH-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    created_at: new Date().toISOString(),
    status: "processing",
    customer: account,
    placed_via: poppy?.agent.id ?? null,
    lines, method, subtotal, delivery,
    total: Math.round((subtotal + delivery) * 100) / 100,
    currency: "GBP",
  };
  // Demo store: no database, so the order is not stored. A real store saves it here.
  return json({ order }, 201);
});

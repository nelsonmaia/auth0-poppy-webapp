import { agentRoute, json } from "@/lib/agent-api";
import { deliveryFee, priceCart } from "@/lib/orders";

// Price a basket. Signed out is fine.
export const POST = agentRoute({}, async (req) => {
  const body = await req.json().catch(() => null);
  const method = body?.method === "collect" ? "collect" : "delivery";
  const { lines, subtotal } = priceCart(Array.isArray(body?.lines) ? body.lines.slice(0, 50) : []);
  if (!lines.length) return json({ error: "empty_basket" }, 400);
  const delivery = deliveryFee(subtotal, method);
  return json({ lines, method, subtotal, delivery, total: Math.round((subtotal + delivery) * 100) / 100, currency: "GBP" });
});

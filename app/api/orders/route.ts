import { NextResponse } from "next/server";
import { auth0 } from "@/lib/auth0";
import { deliveryFee, priceCart, type Order } from "@/lib/orders";

// Protected API: only signed-in users can place an order.
export async function POST(req: Request) {
  const session = await auth0.getSession();
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: { lines?: { slug: string; qty: number }[]; method?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const method = body.method === "collect" ? "collect" : "delivery";
  const { lines, subtotal } = priceCart(Array.isArray(body.lines) ? body.lines.slice(0, 50) : []);
  if (!lines.length) {
    return NextResponse.json({ error: "empty_cart" }, { status: 400 });
  }

  const delivery = deliveryFee(subtotal, method);
  const order: Order = {
    id: `PH-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    email: session.user.email,
    lines,
    subtotal,
    delivery,
    total: Math.round((subtotal + delivery) * 100) / 100,
    method,
  };

  // Demo store: no database. A real store would persist the order here,
  // keyed by session.user.sub.
  return NextResponse.json({ order });
}

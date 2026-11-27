import CartView from "./CartView";
import { getVisitor } from "@/lib/visitor";

export const metadata = { title: "Shopping bag — Poppy Home" };

export default async function CartPage() {
  const v = await getVisitor();
  return <CartView signedIn={v.signedIn} agentGuest={v.kind === "agent" && v.state === "guest"} />;
}

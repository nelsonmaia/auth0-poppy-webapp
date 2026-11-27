import CartView from "./CartView";
import { auth0 } from "@/lib/auth0";

export const metadata = { title: "Shopping bag — Poppy Home" };

export default async function CartPage() {
  const session = await auth0.getSession();
  return <CartView signedIn={!!session} />;
}

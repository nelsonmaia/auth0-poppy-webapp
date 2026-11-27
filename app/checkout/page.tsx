import { redirect } from "next/navigation";
import { auth0 } from "@/lib/auth0";
import CheckoutForm from "./CheckoutForm";

export const metadata = { title: "Checkout — Poppy Home" };

export default async function CheckoutPage() {
  const session = await auth0.getSession();
  if (!session) redirect("/auth/login?returnTo=/checkout");

  const u = session.user;
  return <CheckoutForm user={{ sub: u.sub, name: u.name ?? "", email: u.email ?? "" }} />;
}

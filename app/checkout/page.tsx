import { redirect } from "next/navigation";
import { auth0 } from "@/lib/auth0";
import CheckoutForm from "./CheckoutForm";
import { getVisitor } from "@/lib/visitor";

export const metadata = { title: "Checkout — Poppy Home" };

export default async function CheckoutPage() {
  const [session, visitor] = await Promise.all([auth0.getSession(), getVisitor()]);
  if (!session && visitor.kind === "agent") {
    return (
      <div className="wrap section narrow">
        <h1 className="page-title">Sign in through your agent to check out</h1>
        <p className="muted">
          A personal agent is browsing as a guest. Guests can fill a bag, but placing an order needs the customer&apos;s account.
          Ask your agent to sign you in to Poppy Home, and it will come back signed in.
        </p>
      </div>
    );
  }
  if (!session) redirect("/auth/login?returnTo=/checkout");

  const u = session.user;
  return <CheckoutForm user={{ sub: u.sub, name: u.name ?? "", email: u.email ?? "" }} />;
}

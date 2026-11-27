import { redirect } from "next/navigation";
import { auth0 } from "@/lib/auth0";
import OrderHistory from "./OrderHistory";

export const metadata = { title: "My account — Poppy Home" };

export default async function AccountPage() {
  const session = await auth0.getSession();
  if (!session) redirect("/auth/login?returnTo=/account");
  const u = session.user;

  return (
    <div className="wrap section">
      <h1 className="page-title">Hej {u.given_name ?? u.name}!</h1>
      <div className="account-grid">
        <section className="panel profile">
          {u.picture && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={u.picture} alt="" className="avatar avatar-lg" referrerPolicy="no-referrer" />
          )}
          <div>
            <h2>{u.name}</h2>
            <p>{u.email} {u.email_verified ? <span className="pill pill-ok">Verified</span> : <span className="pill">Unverified</span>}</p>
            <p className="muted small">Poppy Family member · Signed in via Auth0</p>
            <p className="muted small mono">{u.sub}</p>
          </div>
          <a href="/auth/logout" className="btn btn-ghost">Log out</a>
        </section>
        <section className="panel family-card">
          <p className="eyebrow">Poppy Family</p>
          <h2>Your member perks</h2>
          <ul className="perks">
            <li>Member-only prices every month</li>
            <li>90-day price protection</li>
            <li>Free coffee or tea in store</li>
          </ul>
        </section>
      </div>
      <section className="section">
        <h2>My orders</h2>
        <OrderHistory sub={u.sub} />
      </section>
    </div>
  );
}

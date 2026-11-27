import Link from "next/link";
import { auth0 } from "@/lib/auth0";
import { categories } from "@/lib/catalog";
import CartBadge from "./CartBadge";
import Logo from "./Logo";
import AgentBanner from "./AgentBanner";
import { getVisitor } from "@/lib/visitor";

export default async function Header() {
  const [session, visitor] = await Promise.all([auth0.getSession(), getVisitor()]);
  const user = session?.user;
  const guestAgent = visitor.kind === "agent" && visitor.state === "guest";
  const firstName = user?.given_name ?? user?.name?.split(" ")[0] ?? user?.nickname;

  return (
    <header className="site-header">
      <AgentBanner visitor={visitor} />
      <div className="utility-bar">
        <div className="wrap utility-inner">
          <span>Free delivery on orders over £75</span>
          <span className="hide-sm">Click &amp; collect from £3 · 365-day returns</span>
        </div>
      </div>
      <div className="wrap header-main">
        <Link href="/" className="logo-link" aria-label="Poppy Home — home">
          <Logo />
        </Link>
        <form action="/products" className="search" role="search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <input name="q" type="search" placeholder="What are you looking for?" aria-label="Search products" />
        </form>
        <nav className="header-actions" aria-label="Account and bag">
          {user ? (
            <Link href="/account" className="account-link">
              {user.picture ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.picture} alt="" className="avatar" referrerPolicy="no-referrer" />
              ) : (
                <span className="avatar avatar-fallback">{(firstName ?? "?")[0]}</span>
              )}
              <span className="hide-sm">Hej {firstName}!</span>
            </Link>
          ) : guestAgent ? (
            <span className="account-link" title="Agent guest">
              <span className="avatar avatar-fallback avatar-agent">✦</span>
              <span className="hide-sm">Agent guest</span>
            </span>
          ) : (
            <a href="/auth/login" className="account-link">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
              </svg>
              <span className="hide-sm">Hej! Log in</span>
            </a>
          )}
          <CartBadge />
        </nav>
      </div>
      <nav className="wrap cat-nav" aria-label="Categories">
        <Link href="/products">All products</Link>
        {categories.map((c) => (
          <Link key={c.id} href={`/products?category=${c.id}`}>{c.name}</Link>
        ))}
        <Link href="/products?deals=1" className="deal-link">Offers</Link>
      </nav>
    </header>
  );
}

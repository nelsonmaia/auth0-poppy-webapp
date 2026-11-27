# Poppy Home — retail demo with Auth0

A Scandinavian-style home-furnishings store built with **Next.js 16 (App Router)** and **Auth0** (`@auth0/nextjs-auth0` v4).

- Home page with hero, category rail, offers, new-in and favourites
- Product listing with category filters, search (`/products?q=`) and sorting
- Product detail pages, shopping bag (saved in the browser)
- **Auth0 login / sign-up / logout** (`/auth/login`, `/auth/login?screen_hint=signup`, `/auth/logout`)
- **Protected pages**: `/checkout`, `/account`, `/order/[id]` redirect to Auth0 when signed out
- **Protected API**: `POST /api/orders` returns 401 without a session and re-prices the cart server-side

> Demo store: no payment is taken and orders are kept in the shopper's browser (keyed by their Auth0 `sub`). Swap `app/api/orders/route.ts` for a real database when needed.

## 1. Create the Auth0 application

In the [Auth0 Dashboard](https://manage.auth0.com) → **Applications → Create Application → Regular Web Application**. Under **Settings**:

| Setting | Value |
| --- | --- |
| Allowed Callback URLs | `http://localhost:3000/auth/callback, https://YOUR-APP.vercel.app/auth/callback` |
| Allowed Logout URLs | `http://localhost:3000, https://YOUR-APP.vercel.app` |
| Allowed Web Origins | `http://localhost:3000, https://YOUR-APP.vercel.app` |

Or with the Auth0 CLI:

```bash
auth0 apps create --name "Poppy Home" --type regular \
  --callbacks "http://localhost:3000/auth/callback" \
  --logout-urls "http://localhost:3000" --reveal-secrets
```

## 2. Run locally

```bash
cp .env.example .env.local   # fill in AUTH0_DOMAIN, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET
openssl rand -hex 32         # paste into AUTH0_SECRET
npm install
npm run dev
```

## 3. Deploy to Vercel

1. Import this repo in Vercel (framework preset: Next.js).
2. Add environment variables: `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID`, `AUTH0_CLIENT_SECRET`, `AUTH0_SECRET`.
   Optionally set `APP_BASE_URL=https://YOUR-APP.vercel.app`; if you leave it unset the SDK infers the URL from the request, which keeps preview deployments working (each preview URL must still be listed in Auth0's Allowed Callback URLs, or use a wildcard like `https://*.vercel.app/auth/callback` for testing only).
3. Add the production URL to the Auth0 callback / logout / web-origin lists above.

## Project layout

```
proxy.ts                  Auth0 middleware (Next 16 "proxy") – mounts /auth/* routes
lib/auth0.ts              Auth0Client instance
lib/catalog.ts            Product + category data
lib/orders.ts             Server-side pricing helpers
app/                      Pages (home, products, cart, checkout, account, order) + /api/orders
components/               Header, footer, product cards, cart context, SVG product art
```

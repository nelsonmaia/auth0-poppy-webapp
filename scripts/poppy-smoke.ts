// Calls the real agent API route handlers with Session JWTs signed by a fake
// Personal Agent (@auth0/auth0-api-js/testing). No network, no Auth0 tokens.
// Run: AUTH0_DOMAIN=lozano.jp.auth0.com npx tsx scripts/poppy-smoke.ts
import { ApiClient } from "@auth0/auth0-api-js";
import { createTestAgent } from "@auth0/auth0-api-js/testing";
import { setApiClientForTests, PUBLIC_ORIGIN } from "@/lib/agent-api";
import poppy from "@/poppy.json";
import * as products from "@/app/api/v1/products/route";
import * as orders from "@/app/api/v1/orders/route";
import * as quote from "@/app/api/v1/quote/route";

const ISSUER = poppy.auth.issuer;
let failed = 0;
function check(name: string, ok: boolean, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  — " + detail : ""}`);
  if (!ok) failed++;
}

async function main() {
  const agent = await createTestAgent({ cimdUrl: "https://agent.test/agent.json" });
  setApiClientForTests(
    new ApiClient({
      domain: process.env.AUTH0_DOMAIN ?? "lozano.jp.auth0.com",
      audience: PUBLIC_ORIGIN,
      poppy: { verifySession: true, publicOrigin: PUBLIC_ORIGIN, agents: [agent.cimdUrl], agentMetadata: { fetch: agent.fetch } },
    }),
  );
  const call = async (handler: (r: Request) => Promise<Response>, method: string, path: string, headers: Record<string, string> = {}, body?: unknown) => {
    const res = await handler(new Request(PUBLIC_ORIGIN + path, { method, headers: { ...headers, ...(body ? { "content-type": "application/json" } : {}) }, body: body ? JSON.stringify(body) : undefined }));
    return { status: res.status, headers: res.headers, body: await res.json().catch(() => null) };
  };
  const sess = (htm: string, path: string, extra: Record<string, unknown> = {}) =>
    agent.createRequestHeaders({ aud: ISSUER, htm, htu: PUBLIC_ORIGIN + path, sid: "sess-1", sub: "user-pairwise-1", ...extra });

  let r = await call(products.GET, "GET", "/api/v1/products?q=sofa");
  check("browse without any Session", r.status === 200 && r.body.products.length > 0, `${r.status}, ${r.body?.products?.length} products`);

  r = await call(products.GET, "GET", "/api/v1/products?category=chairs", await sess("GET", "/api/v1/products"));
  check("browse with a signed-out Session", r.status === 200, String(r.status));

  r = await call(quote.POST, "POST", "/api/v1/quote", await sess("POST", "/api/v1/quote"), { lines: [{ slug: "sova-armchair", qty: 2 }] });
  check("quote with a signed-out Session", r.status === 200 && r.body.total === 398, JSON.stringify(r.body?.total));

  r = await call(orders.POST, "POST", "/api/v1/orders", await sess("POST", "/api/v1/orders"), { lines: [{ slug: "sova-armchair", qty: 1 }] });
  const ch = r.headers.get("www-authenticate") ?? "";
  check("order signed out → 401 sign-in challenge", r.status === 401 && ch.includes('scope="orders:write"') && /DPoP/.test(ch), `${r.status} ${ch}`);

  const noVersion = await sess("GET", "/api/v1/products"); delete noVersion["poppy-version"];
  r = await call(products.GET, "GET", "/api/v1/products", noVersion);
  check("Session without Poppy-Version → 400 version_unsupported", r.status === 400 && r.body?.error === "version_unsupported", `${r.status} ${JSON.stringify(r.body)}`);

  r = await call(products.GET, "GET", "/api/v1/products", await sess("GET", "/api/v1/quote"));
  check("Session signed for another URL → 400 invalid_session", r.status === 400 && r.body?.error === "invalid_session", `${r.status} ${JSON.stringify(r.body)}`);

  r = await call(products.GET, "GET", "/api/v1/products", await sess("GET", "/api/v1/products", { aud: "https://someone-else.auth0.com/" }));
  check("Session for another issuer → 400 invalid_session", r.status === 400 && r.body?.error === "invalid_session", `${r.status} ${JSON.stringify(r.body)}`);

  const stranger = await createTestAgent({ cimdUrl: "https://stranger.test/agent.json" });
  r = await call(products.GET, "GET", "/api/v1/products", await stranger.createRequestHeaders({ aud: ISSUER, htm: "GET", htu: PUBLIC_ORIGIN + "/api/v1/products", sid: "s", sub: "u" }));
  check("unregistered agent → 400 invalid_session", r.status === 400 && r.body?.error === "invalid_session", `${r.status} ${JSON.stringify(r.body)}`);

  console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
  process.exit(failed ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });

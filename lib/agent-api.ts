import {
  ApiClient,
  SignInRequiredError,
  toHttpErrorResponse,
  type VerifiedPoppyRequest,
} from "@auth0/auth0-api-js";
import poppyConfig from "@/poppy.json";

export const PUBLIC_ORIGIN = `https://${poppyConfig.organization.domain}`;
export const API_AUDIENCE = process.env.AUTH0_AUDIENCE ?? PUBLIC_ORIGIN;

// The agents this store accepts, each as its client metadata (CIMD) URL.
// Unset: any agent is accepted (fine for testing, not for production).
const agents = process.env.POPPY_AGENTS?.split(",").map((s) => s.trim()).filter(Boolean);

let client: ApiClient | undefined;
function apiClient() {
  client ??= new ApiClient({
    domain: process.env.AUTH0_DOMAIN!,
    audience: API_AUDIENCE,
    poppy: {
      verifySession: true,
      publicOrigin: PUBLIC_ORIGIN,
      ...(agents?.length ? { agents } : {}),
    },
  });
  return client;
}

/** Test hook: lets scripts/poppy-smoke.ts swap in a client that uses a fake agent's keys. */
export function setApiClientForTests(c: ApiClient) {
  client = c;
}

type Ctx = VerifiedPoppyRequest & { account: string | null };
type Options = { scopes?: string[]; requireSession?: boolean };

function json(body: unknown, status = 200, headers?: HeadersInit) {
  return Response.json(body, { status, headers: { "cache-control": "no-store", ...headers } });
}

/**
 * Wraps an agent API route: verifies the Poppy-Session header and any access token,
 * then enforces the operation's scopes. Answers with the status, challenges and
 * error bodies Poppy 1.0 asks for.
 */
export function agentRoute(opts: Options, handler: (req: Request, ctx: Ctx) => Promise<Response> | Response) {
  return async (req: Request) => {
    try {
      const verified = await apiClient().verifyPoppyRequest({
        method: req.method,
        url: new URL(req.url).pathname,
        headers: Object.fromEntries(req.headers),
        requireSession: opts.requireSession,
      });
      const { poppy, claims } = verified;
      const account = poppy?.state === "signed_out" ? null : ((claims?.sub as string | undefined) ?? null);

      if (opts.scopes?.length) {
        if (!account) throw new SignInRequiredError({ scope: opts.scopes });
        const granted = new Set(String(claims?.scope ?? "").split(" ").filter(Boolean));
        const missing = opts.scopes.filter((s) => !granted.has(s));
        if (missing.length) {
          const scope = opts.scopes.join(" ");
          const h = new Headers({ "content-type": "application/json", "cache-control": "no-store" });
          h.append("WWW-Authenticate", `Bearer realm="api", error="insufficient_scope", scope="${scope}"`);
          h.append("WWW-Authenticate", `DPoP error="insufficient_scope", scope="${scope}", algs="ES256"`);
          return new Response(JSON.stringify({ error: "insufficient_scope", scope }), { status: 403, headers: h });
        }
      }
      return await handler(req, { ...verified, account });
    } catch (err) {
      const failure = toHttpErrorResponse(err);
      if (!failure) {
        console.error("agent api error", err);
        return json({ error: "server_error" }, 500);
      }
      const h = new Headers({ "content-type": "application/json", "cache-control": "no-store" });
      for (const [k, v] of Object.entries(failure.headers ?? {})) {
        for (const one of [v].flat()) if (one != null) h.append(k, String(one));
      }
      return new Response(JSON.stringify(failure.body ?? {}), { status: failure.status, headers: h });
    }
  };
}

export { json };

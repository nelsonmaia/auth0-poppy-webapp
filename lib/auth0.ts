import { Auth0Client } from "@auth0/nextjs-auth0/server";
import poppyConfig from "../poppy.json";

// Reads AUTH0_DOMAIN, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET, AUTH0_SECRET
// and (optionally) APP_BASE_URL from the environment.
//
// AUTH0_AUDIENCE is the identifier of the Poppy Home API. Agents get tokens for it,
// and a browser join must log in with the same audience. Leave it unset until the
// API exists in the tenant, or logins fail with "Service not found".
const audience = process.env.AUTH0_AUDIENCE;

export const auth0 = new Auth0Client({
  authorizationParameters: {
    scope: "openid profile email",
    ...(audience ? { audience } : {}),
  },
  // Personal agents (Poppy 1.0, beta): serves /.well-known/poppy.json and
  // /.well-known/oauth-protected-resource, accepts an agent's browser join at
  // /auth/login, and exposes auth0.poppy.getContext().
  poppy: { config: poppyConfig },
});

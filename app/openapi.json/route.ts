import poppyConfig from "@/poppy.json";
import { categories } from "@/lib/catalog";

const origin = `https://${poppyConfig.organization.domain}`;
const issuer = poppyConfig.auth.issuer;
const open = [{}];

const doc = {
  openapi: "3.1.0",
  info: {
    title: "Poppy Home API",
    version: "1.0.0",
    description:
      "Shop Poppy Home, a home-furnishings store. Browse and price items signed out; place orders after the customer signs in. Prices are in GBP.",
  },
  servers: [{ url: origin }],
  components: {
    securitySchemes: {
      auth0: {
        type: "oauth2",
        description: "Auth0 for Poppy Home. Tokens are DPoP-bound; send them with a Poppy-Session header.",
        flows: {
          authorizationCode: {
            authorizationUrl: `${issuer}authorize`,
            tokenUrl: `${issuer}oauth/token`,
            refreshUrl: `${issuer}oauth/token`,
            scopes: poppyConfig.auth.scopes,
          },
        },
      },
    },
    schemas: {
      Money: { type: "object", required: ["amount", "currency"], properties: { amount: { type: "number" }, currency: { type: "string", enum: ["GBP"] } } },
      Product: {
        type: "object",
        properties: {
          slug: { type: "string", description: "Stable product identifier" },
          name: { type: "string" }, type: { type: "string" }, category: { type: "string", enum: categories.map((c) => c.id) },
          colour: { type: "string" }, price: { $ref: "#/components/schemas/Money" }, previous_price: { $ref: "#/components/schemas/Money" },
          rating: { type: "number" }, reviews: { type: "integer" }, dimensions: { type: "string" }, description: { type: "string" },
          url: { type: "string", format: "uri" },
        },
      },
      BasketRequest: {
        type: "object",
        required: ["lines"],
        properties: {
          lines: { type: "array", maxItems: 50, items: { type: "object", required: ["slug", "qty"], properties: { slug: { type: "string" }, qty: { type: "integer", minimum: 1, maximum: 99 } } } },
          method: { type: "string", enum: ["delivery", "collect"], default: "delivery", description: "Home delivery (free over £75, else £5) or click & collect (£3)" },
        },
      },
      Error: { type: "object", properties: { error: { type: "string" } } },
    },
  },
  paths: {
    "/api/v1/products": {
      get: {
        operationId: "searchProducts",
        summary: "Search the catalogue",
        description: "Lists products, optionally filtered by a search term, a category or items on sale. Works signed out.",
        security: open,
        parameters: [
          { name: "q", in: "query", schema: { type: "string" }, description: "Words to match against name, type, colour or category" },
          { name: "category", in: "query", schema: { type: "string", enum: categories.map((c) => c.id) } },
          { name: "on_sale", in: "query", schema: { type: "boolean" }, description: "Only items with a lower price" },
        ],
        responses: { "200": { description: "Matching products", content: { "application/json": { schema: { type: "object", properties: { products: { type: "array", items: { $ref: "#/components/schemas/Product" } } } } } } } },
      },
    },
    "/api/v1/products/{slug}": {
      get: {
        operationId: "getProduct",
        summary: "Get one product",
        description: "Returns the details of one product by its slug. Works signed out.",
        security: open,
        parameters: [{ name: "slug", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "The product", content: { "application/json": { schema: { $ref: "#/components/schemas/Product" } } } }, "404": { description: "No such product" } },
      },
    },
    "/api/v1/quote": {
      post: {
        operationId: "quoteBasket",
        summary: "Price a basket",
        description: "Prices a basket with delivery, without placing an order. Use it to show the customer the total before ordering. Works signed out.",
        security: open,
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/BasketRequest" } } } },
        responses: { "200": { description: "Priced basket" }, "400": { description: "Empty or invalid basket" } },
      },
    },
    "/api/v1/orders": {
      post: {
        operationId: "placeOrder",
        summary: "Place an order",
        description: "Places an order in the customer's account and charges them. Always confirm the items and total with the customer first. Needs the customer to be signed in.",
        security: [{ auth0: ["orders:write"] }],
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/BasketRequest" } } } },
        responses: { "201": { description: "Order placed" }, "401": { description: "Sign-in needed" }, "403": { description: "The orders:write scope was not granted" } },
      },
    },
    "/api/v1/me": {
      get: {
        operationId: "getAccount",
        summary: "Who is signed in",
        description: "Returns the customer's account ID and the agent's granted scopes.",
        security: [{ auth0: ["account:read"] }],
        responses: { "200": { description: "The account" }, "401": { description: "Sign-in needed" } },
      },
    },
  },
};

export function GET() {
  return Response.json(doc, { headers: { "cache-control": "public, max-age=300" } });
}

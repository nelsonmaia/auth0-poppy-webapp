import { agentRoute, json } from "@/lib/agent-api";
import { getProduct } from "@/lib/catalog";
import { toApiProduct } from "@/lib/api-product";

export const GET = agentRoute({}, (req) => {
  const slug = decodeURIComponent(new URL(req.url).pathname.split("/").pop() ?? "");
  const p = getProduct(slug);
  return p ? json(toApiProduct(p)) : json({ error: "not_found" }, 404);
});

import { agentRoute, json } from "@/lib/agent-api";

export const GET = agentRoute({ scopes: ["account:read"] }, (_req, { account, poppy, claims }) =>
  json({
    account,
    agent: poppy ? { id: poppy.agent.id, poppy_agent_id: poppy.agent.poppyAgentId ?? null, session: poppy.sessionId } : null,
    scopes: String(claims?.scope ?? "").split(" ").filter(Boolean),
  }),
);

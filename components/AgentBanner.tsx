import type { Visitor } from "@/lib/visitor";

function agentName(id: string) {
  try {
    return new URL(id).host;
  } catch {
    return id;
  }
}

export default function AgentBanner({ visitor }: { visitor: Visitor }) {
  if (visitor.kind !== "agent") return null;
  return (
    <div className={`agent-banner ${visitor.state === "guest" ? "agent-guest" : "agent-in"}`} role="status">
      <div className="wrap agent-inner">
        <span aria-hidden>✦</span>
        {visitor.state === "guest" ? (
          <span>
            A personal agent (<strong>{agentName(visitor.agent)}</strong>) is browsing as a guest. It can look around and fill a bag;
            ask it to sign you in to Poppy Home before it checks out.
          </span>
        ) : (
          <span>
            Your personal agent (<strong>{agentName(visitor.agent)}</strong>) is shopping in your account.
          </span>
        )}
      </div>
    </div>
  );
}

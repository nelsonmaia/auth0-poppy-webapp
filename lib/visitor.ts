import { auth0 } from "./auth0";

export type Visitor =
  | { kind: "human"; signedIn: boolean }
  | { kind: "agent"; state: "guest" | "signed_in"; agent: string; signedIn: boolean };

/** Who is driving the browser: a person, an agent guest, or a signed-in agent. */
export async function getVisitor(): Promise<Visitor> {
  const [ctx, session] = await Promise.all([
    auth0.poppy.getContext().catch(() => ({ kind: "human" as const })),
    auth0.getSession(),
  ]);
  if (ctx.kind === "agent") {
    return { kind: "agent", state: ctx.state, agent: ctx.act.sub, signedIn: ctx.state === "signed_in" && !!session };
  }
  return { kind: "human", signedIn: !!session };
}

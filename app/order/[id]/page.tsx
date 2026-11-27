import { redirect } from "next/navigation";
import { auth0 } from "@/lib/auth0";
import OrderView from "./OrderView";

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth0.getSession();
  if (!session) redirect(`/auth/login?returnTo=/order/${encodeURIComponent(id)}`);
  return <OrderView id={id} sub={session.user.sub} firstName={session.user.given_name ?? session.user.name ?? ""} />;
}

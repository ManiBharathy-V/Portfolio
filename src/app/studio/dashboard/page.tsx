import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const instant = false;

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/studio");
  }

  return (
    <main>
      <h1>Owner Dashboard</h1>
      <p>Signed in as: {session.user.email}</p>
    </main>
  );
}
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { StudioNav } from "./studio-nav";

export const instant = false;

export default async function StudioLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <div className="min-h-screen bg-bg text-ink">
      {session && <StudioNav email={session.user.email} />}
      <div className="mx-auto max-w-4xl px-6 py-10 md:px-12">{children}</div>
    </div>
  );
}
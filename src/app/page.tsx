import { Suspense } from "react";
import { io } from "next/cache";
import { prisma } from "@/lib/prisma";

async function ProfileContent() {
  await io();

  const profile = await prisma.profile.findFirst({ where: { published: true } });

  if (!profile) {
    return <p>Site content coming soon.</p>;
  }

  return (
    <>
      <h1>{profile.name}</h1>
      <p>{profile.roleHeadline}</p>
      <p>{profile.valueProposition}</p>
    </>
  );
}

export default function HomePage() {
  return (
    <main>
      <Suspense fallback={<p>Loading…</p>}>
        <ProfileContent />
      </Suspense>
    </main>
  );
}
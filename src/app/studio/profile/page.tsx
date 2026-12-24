import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProfileForm } from "./profile-form";

export const instant = false;

export default async function ProfileAdminPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/studio");

  const profile = await prisma.profile.findFirst();

  return (
    <main>
      <h1>Edit Profile</h1>
      <ProfileForm profile={profile} />
    </main>
  );
}
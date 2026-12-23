import "dotenv/config";
import { auth } from "@/lib/auth";


async function main() {
  const email = process.env.OWNER_EMAIL;
  const password = process.env.OWNER_PASSWORD;
  const name = process.env.OWNER_NAME ?? "Owner";

  if (!email || !password) {
    throw new Error("OWNER_EMAIL and OWNER_PASSWORD must be set in the environment before seeding.");
  }

  const result = await auth.api.signUpEmail({
    body: { email, password, name },
  });

  console.log("Owner account created:", result);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
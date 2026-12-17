import { config } from "dotenv";
import { hashPassword } from "../src/lib/auth/password";
import { createPrismaClient } from "../src/lib/db/create-prisma-client";

config({ path: [".env.local", ".env"] });

function requiredEnvironmentValue(name: string) {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`${name} must be set before seeding the administrator.`);
  }

  return value;
}

async function seedInitialAdmin() {
  const email = requiredEnvironmentValue("INITIAL_ADMIN_EMAIL").toLowerCase();
  const password = requiredEnvironmentValue("INITIAL_ADMIN_PASSWORD");
  const connectionString = requiredEnvironmentValue("DATABASE_URL");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("INITIAL_ADMIN_EMAIL must be a valid email address.");
  }

  if (password.length < 12 || Buffer.byteLength(password, "utf8") > 1024) {
    throw new Error(
      "INITIAL_ADMIN_PASSWORD must be at least 12 characters and no more than 1024 bytes.",
    );
  }

  const prisma = createPrismaClient(connectionString);

  try {
    const result = await prisma.adminUser.createMany({
      data: [
        {
          email,
          passwordHash: await hashPassword(password),
          role: "ADMIN",
        },
      ],
      skipDuplicates: true,
    });

    if (result.count === 0) {
      console.info("Initial administrator already exists; no changes made.");
      return;
    }

    console.info("Initial administrator created.");
  } finally {
    await prisma.$disconnect();
  }
}

seedInitialAdmin().catch((error: unknown) => {
  const errorType = error instanceof Error ? error.name : "Unknown error";
  console.error("Initial administrator seeding failed.", errorType);
  process.exitCode = 1;
});

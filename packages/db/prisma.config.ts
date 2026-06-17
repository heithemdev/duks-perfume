import "dotenv/config";
import { defineConfig } from "prisma/config";

const fallbackUrl = "postgresql://prisma:prisma@localhost:5432/prisma";
const directUrl = readEnv("DIRECT_URL");
const databaseUrl = readEnv("DATABASE_URL");
const datasourceUrl = directUrl ?? databaseUrl ?? fallbackUrl;

const requiresDirectUrl = process.argv.some((argument) =>
  ["migrate", "push", "pull", "execute"].includes(argument),
);

if (requiresDirectUrl && !directUrl) {
  throw new Error(
    "Missing DIRECT_URL. Prisma migration and introspection commands need the direct database connection string.",
  );
}

function readEnv(name: string) {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: datasourceUrl,
  },
});

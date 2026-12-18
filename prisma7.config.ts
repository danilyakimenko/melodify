import { defineConfig, env } from "prisma/config";
import "dotenv/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "prisma/seed.ts"
  },
  datasource: {
    url: env("DIRECT_URL"), // для миграций — прямой URL
  },
});
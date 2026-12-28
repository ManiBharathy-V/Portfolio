import { PrismaClient } from "../../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

console.log("DB_USER present:", !!process.env.DB_USER, "length:", process.env.DB_USER?.length);
console.log("DB_PASSWORD present:", !!process.env.DB_PASSWORD, "length:", process.env.DB_PASSWORD?.length);
console.log("DB_NAME present:", !!process.env.DB_NAME, "length:", process.env.DB_NAME?.length);

const adapter = new PrismaMariaDb({
  host: "127.0.0.1",
  port: 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 3,
});

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
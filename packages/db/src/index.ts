import { PrismaClient } from "@prisma/client";

// Single shared Prisma client for every service.
export const prisma = new PrismaClient();

// Re-export generated model types and the Prisma namespace.
export * from "@prisma/client";

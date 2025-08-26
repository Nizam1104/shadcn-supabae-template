// src/utils/prisma.ts
import { PrismaClient } from '@prisma/client';

declare global {
  // allow global `var` in TypeScript
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

export const prisma =
  global.prisma ||
  new PrismaClient({
    log: ['query', 'error', 'warn'], // optional logs
  });

if (process.env.NODE_ENV !== 'production') {
  global.prisma = prisma; // cache in dev mode
}

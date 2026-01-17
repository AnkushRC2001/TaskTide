import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import path from 'path';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

// Use absolute path to database file
const dbPath = path.join(process.cwd(), 'dev.db');
const adapter = new PrismaLibSql({
  url: `file:${dbPath}`
});

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'],
    adapter,
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

import 'fastify';
import { prisma } from '@ledger/prisma/client';

declare module 'fastify' {
  interface FastifyInstance {
    prisma: typeof prisma;
  }
}

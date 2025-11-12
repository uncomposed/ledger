import { FastifyPluginCallback } from 'fastify';
import { env } from '../env';

export const registerHealthRoutes: FastifyPluginCallback = (fastify, _opts, done) => {
  fastify.get('/', async () => {
    await fastify.prisma.$queryRaw`SELECT 1`;

    return {
      status: 'ok',
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    };
  });

  done();
};

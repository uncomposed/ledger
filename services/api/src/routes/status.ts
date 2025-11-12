import { FastifyPluginCallback } from 'fastify';

export const registerStatusRoutes: FastifyPluginCallback = (fastify, _opts, done) => {
  fastify.get('/', async () => {
    const [environments, locations, entities, captures, tasks, inventory] = await Promise.all([
      fastify.prisma.environment.count(),
      fastify.prisma.location.count(),
      fastify.prisma.entity.count(),
      fastify.prisma.capture.count(),
      fastify.prisma.task.count(),
      fastify.prisma.inventoryItem.count(),
    ]);

    return {
      db: 'ok',
      counts: {
        environments,
        locations,
        entities,
        captures,
        tasks,
        inventory,
      },
      timestamp: new Date().toISOString(),
    };
  });

  done();
};

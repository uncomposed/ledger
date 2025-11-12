import Fastify from 'fastify';
import { env } from './env';
import { prismaPlugin } from './plugins/prisma';
import { registerHealthRoutes } from './routes/health';
import { registerRoadmapRoutes } from './routes/roadmap';
import { registerStatusRoutes } from './routes/status';
import { registerTaskRoutes } from './routes/tasks';
import { registerCaptureRoutes } from './routes/captures';
import { registerInventoryRoutes } from './routes/inventory';
import { registerApprovalRoutes } from './routes/approvals';

export const buildServer = () => {
  const app = Fastify({
    logger: {
      level: env.NODE_ENV === 'production' ? 'info' : 'debug',
    },
  });

  app.register(prismaPlugin);
  app.register(registerHealthRoutes, { prefix: '/health' });
  app.register(registerRoadmapRoutes, { prefix: '/roadmap' });
  app.register(registerStatusRoutes, { prefix: '/status' });
  app.register(registerTaskRoutes, { prefix: '/tasks' });
  app.register(registerCaptureRoutes, { prefix: '/captures' });
  app.register(registerInventoryRoutes, { prefix: '/inventory' });
  app.register(registerApprovalRoutes, { prefix: '/approvals' });

  return app;
};

const start = async () => {
  const app = buildServer();
  try {
    await app.listen({ port: env.PORT, host: '0.0.0.0' });
  } catch (error) {
    app.log.error(error, 'Failed to start API server');
    process.exit(1);
  }
};

if (import.meta.url === `file://${process.argv[1]}`) {
  start();
}

import { FastifyPluginCallback } from 'fastify';
import { defaultRoadmap, roadmapSchema } from '@ledger/contracts';

export const registerRoadmapRoutes: FastifyPluginCallback = (fastify, _opts, done) => {
  fastify.get('/', async () => {
    // If future implementations fetch from DB, we'll parse before returning
    return roadmapSchema.parse({ ...defaultRoadmap, lastUpdated: new Date().toISOString() });
  });

  done();
};

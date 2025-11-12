import { FastifyPluginCallback } from 'fastify';
import {
  createTaskInputSchema,
  taskListSchema,
  taskSummarySchema,
} from '@ledger/contracts';

export const registerTaskRoutes: FastifyPluginCallback = (fastify, _opts, done) => {
  fastify.get('/', async () => {
    const tasks = await fastify.prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        location: true,
        steps: true,
      },
      take: 25,
    });

    const payload = tasks.map((task) => ({
      id: task.id,
      title: task.title,
      status: task.status,
      location: task.location?.name ?? null,
      totalSteps: task.steps.length,
      pendingSteps: task.steps.filter((step) => step.status !== 'COMPLETE').length,
      updatedAt: task.updatedAt.toISOString(),
    }));

    return taskListSchema.parse(payload);
  });

  fastify.post('/', async (request, reply) => {
    const body = createTaskInputSchema.parse(request.body);

    let environmentId = body.environmentId ?? null;
    if (!environmentId && body.environmentSlug) {
      const env = await fastify.prisma.environment.findUnique({
        where: { slug: body.environmentSlug },
        select: { id: true },
      });
      if (!env) {
        reply.code(400);
        return { message: 'Unknown environment slug' };
      }
      environmentId = env.id;
    }

    if (!environmentId) {
      reply.code(400);
      return { message: 'environmentId or environmentSlug is required' };
    }

    const task = await fastify.prisma.task.create({
      data: {
        environmentId,
        locationId: body.locationId,
        title: body.title,
        description: body.description,
        steps: {
          create: body.steps.map((step, index) => ({
            title: step.title,
            order: index + 1,
            skillTags: step.skillTags,
            equipmentTags: step.equipmentTags,
          })),
        },
      },
      include: { location: true, steps: true },
    });

    const response = taskSummarySchema.parse({
      id: task.id,
      title: task.title,
      status: task.status,
      location: task.location?.name ?? null,
      totalSteps: task.steps.length,
      pendingSteps: task.steps.filter((step) => step.status !== 'COMPLETE').length,
      updatedAt: task.updatedAt.toISOString(),
    });

    reply.code(201);
    return response;
  });

  done();
};

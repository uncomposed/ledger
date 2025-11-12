import { FastifyPluginCallback } from 'fastify';
import {
  captureListSchema,
  captureSummarySchema,
  createCaptureInputSchema,
} from '@ledger/contracts';

export const registerCaptureRoutes: FastifyPluginCallback = (fastify, _opts, done) => {
  fastify.get('/', async () => {
    const captures = await fastify.prisma.capture.findMany({
      orderBy: { createdAt: 'desc' },
      include: { location: true },
      take: 25,
    });

    return captureListSchema.parse(
      captures.map((capture) => ({
        id: capture.id,
        environmentId: capture.environmentId,
        lensId: null,
        sensorFidelity: capture.sensorFidelity,
        status: capture.status,
        location: capture.location?.name ?? null,
        createdAt: capture.createdAt.toISOString(),
      }))
    );
  });

  fastify.post('/', async (request, reply) => {
    const body = createCaptureInputSchema.parse(request.body);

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

    const capture = await fastify.prisma.capture.create({
      data: {
        environmentId,
        locationId: body.locationId,
        entityId: body.entityId,
        sensorFidelity: body.sensorFidelity,
        envelopeMeta: body.envelopeMeta,
        payload: body.payload,
      },
      include: { location: true },
    });

    const response = captureSummarySchema.parse({
      id: capture.id,
      environmentId: capture.environmentId,
      lensId: null,
      sensorFidelity: capture.sensorFidelity,
      status: capture.status,
      location: capture.location?.name ?? null,
      createdAt: capture.createdAt.toISOString(),
    });

    reply.code(201);
    return response;
  });

  done();
};

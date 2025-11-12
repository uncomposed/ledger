import { FastifyPluginCallback } from 'fastify';
import { approvalListSchema } from '@ledger/contracts';

export const registerApprovalRoutes: FastifyPluginCallback = (fastify, _opts, done) => {
  fastify.get('/', async () => {
    const approvals = await fastify.prisma.approval.findMany({
      include: {
        environment: true,
      },
      orderBy: { createdAt: 'desc' },
      take: 25,
    });

    return approvalListSchema.parse(
      approvals.map((approval) => ({
        id: approval.id,
        type: approval.diffType,
        state: approval.state,
        scope: approval.environment.name,
        createdAt: approval.createdAt.toISOString(),
      }))
    );
  });

  done();
};

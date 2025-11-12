import { FastifyPluginCallback } from 'fastify';
import { inventoryListSchema } from '@ledger/contracts';

export const registerInventoryRoutes: FastifyPluginCallback = (fastify, _opts, done) => {
  fastify.get('/', async () => {
    const items = await fastify.prisma.inventoryItem.findMany({
      include: { location: true },
      orderBy: { updatedAt: 'desc' },
      take: 50,
    });

    return inventoryListSchema.parse(
      items.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        quantity: Number(item.quantity),
        unit: item.unit,
        location: item.location?.name ?? null,
        updatedAt: item.updatedAt.toISOString(),
      }))
    );
  });

  done();
};

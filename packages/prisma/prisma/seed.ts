import { PrismaClient, TaskStatus, TaskStepStatus, DiffType, ApprovalState } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const environment = await prisma.environment.upsert({
    where: { slug: 'demo-home' },
    update: {
      name: 'Demo Household',
      updatedAt: new Date(),
    },
    create: {
      slug: 'demo-home',
      name: 'Demo Household',
      description: 'Sample environment for the Ledger prototype.',
    },
  });

  await prisma.task.deleteMany({ where: { environmentId: environment.id } });
  await prisma.capture.deleteMany({ where: { environmentId: environment.id } });
  await prisma.inventoryItem.deleteMany({ where: { environmentId: environment.id } });
  await prisma.location.deleteMany({ where: { environmentId: environment.id } });

  const kitchen = await prisma.location.create({
    data: {
      name: 'Kitchen',
      latitude: 37.7749,
      longitude: -122.4194,
      environment: { connect: { id: environment.id } },
    },
  });

  const garage = await prisma.location.create({
    data: {
      name: 'Garage',
      latitude: 37.775,
      longitude: -122.4195,
      environment: { connect: { id: environment.id } },
    },
  });

  await prisma.inventoryItem.createMany({
    data: [
      {
        name: 'Dish Soap',
        category: 'Cleaning',
        quantity: 2,
        unit: 'bottle',
        environmentId: environment.id,
        locationId: kitchen.id,
      },
      {
        name: 'Microfiber Cloths',
        category: 'Cleaning',
        quantity: 12,
        unit: 'pieces',
        environmentId: environment.id,
        locationId: kitchen.id,
      },
      {
        name: 'Drill',
        category: 'Tools',
        quantity: 1,
        unit: 'unit',
        environmentId: environment.id,
        locationId: garage.id,
      },
    ],
  });

  await prisma.task.create({
    data: {
      environmentId: environment.id,
      locationId: kitchen.id,
      title: 'Reset kitchen for tomorrow',
      description: 'Tidy surfaces, run dishwasher, prep coffee.',
      status: TaskStatus.ACTIVE,
      steps: {
        create: [
          {
            title: 'Load dishwasher',
            order: 1,
            status: TaskStepStatus.READY,
            skillTags: ['dishes'],
            equipmentTags: ['dishwasher'],
          },
          {
            title: 'Wipe counters',
            order: 2,
            status: TaskStepStatus.READY,
            skillTags: ['cleaning'],
            equipmentTags: ['cloth', 'spray'],
          },
          {
            title: 'Set coffee maker',
            order: 3,
            status: TaskStepStatus.WAITING,
            skillTags: ['prep'],
            equipmentTags: ['coffee maker'],
          },
        ],
      },
    },
  });

  await prisma.task.create({
    data: {
      environmentId: environment.id,
      locationId: garage.id,
      title: 'Prep garage for vendor visit',
      description: 'Clear workspace and stage materials.',
      status: TaskStatus.PENDING,
      steps: {
        create: [
          {
            title: 'Move boxes to shelf',
            order: 1,
            status: TaskStepStatus.READY,
            skillTags: ['lifting'],
            equipmentTags: ['dolly'],
          },
          {
            title: 'Vacuum floor',
            order: 2,
            status: TaskStepStatus.READY,
            skillTags: ['cleaning'],
            equipmentTags: ['shop vac'],
          },
        ],
      },
    },
  });

  await prisma.capture.createMany({
    data: [
      {
        environmentId: environment.id,
        locationId: kitchen.id,
        sensorFidelity: 'FIRST_CLASS',
        status: 'RECEIVED',
        envelopeMeta: {
          device: 'iPhone 15',
          user: 'demo',
        },
        payload: {
          type: 'image',
          path: '/captures/kitchen-reset.jpg',
        },
      },
      {
        environmentId: environment.id,
        locationId: garage.id,
        sensorFidelity: 'SECOND_CLASS',
        status: 'RECEIVED',
        envelopeMeta: {
          uploader: 'demo@ledger.app',
        },
        payload: {
          type: 'text',
          content: 'Checklist photo: move boxes, vacuum, vendor arrival 9am',
        },
      },
    ],
  });

  const diff = await prisma.inventoryDiff.create({
    data: {
      environmentId: environment.id,
      locationId: kitchen.id,
      payloadAfter: {
        name: 'Dish Soap',
        quantity: 3,
        unit: 'bottle',
      },
      requiresApproval: true,
    },
  });

  await prisma.approval.create({
    data: {
      environmentId: environment.id,
      diffType: DiffType.NEW_ENTRY,
      diffPayload: diff.payloadAfter,
      state: ApprovalState.PENDING,
      inventoryDiffId: diff.id,
    },
  });

  console.info('Seed complete ✅');
}

main()
  .catch((error) => {
    console.error('Seed failed', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

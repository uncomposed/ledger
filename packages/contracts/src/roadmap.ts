import { z } from 'zod';

export const commitmentSchema = z.object({
  title: z.string(),
  description: z.string(),
});

export const workstreamSchema = z.object({
  label: z.string(),
  stages: z.array(z.string()),
});

export const roadmapItemSchema = z.object({
  title: z.string(),
  detail: z.string(),
});

export const roadmapSchema = z.object({
  focus: z.string(),
  commitments: z.array(commitmentSchema),
  workstreams: z.array(workstreamSchema),
  nextUp: z.array(roadmapItemSchema),
  lastUpdated: z.string(),
});

export type RoadmapPayload = z.infer<typeof roadmapSchema>;

export const defaultRoadmap: RoadmapPayload = {
  focus: 'Relational lists with outsourcing hooks. Web-first until Expo mirrors the flows.',
  commitments: [
    {
      title: 'Environment-first scopes',
      description:
        'Every capture, lens run, and approval references a single environment_id. Locations/entities remain scoped views.',
    },
    {
      title: 'Policy before write',
      description:
        'Mutations evaluate declarative policies (write, queue, reject) before touching canonical tables.',
    },
    {
      title: 'Uniform diff approvals',
      description:
        'Tasks, inventory, meals, and receipts all surface diffs so reviewers see context before irreversible actions.',
    },
  ],
  workstreams: [
    {
      label: 'Capture → Lens → Analyst',
      stages: [
        'Envelope payload arrives with telemetry + environment metadata.',
        'Lens module validates, enriches, and emits instructions.',
        'Analyst (AI/manual/professional) writes immutable run logs.',
      ],
    },
    {
      label: 'Domain bundles',
      stages: [
        'Tasks + steps + skills with outsourcing toggles.',
        'Inventory + equipment with procurement diffs.',
        'Meals + ingredients + substitutions tied to locations.',
      ],
    },
    {
      label: 'Approval + outsourcing loops',
      stages: [
        'High-risk diffs enter the queue with reviewers + SLAs.',
        'Vendors can bid on to-dos or procurements straight from diffs.',
        'Idempotent completion flows attach OQE evidence and receipts.',
      ],
    },
  ],
  nextUp: [
    {
      title: 'Lens registry',
      detail: 'Prisma-backed package that versions prompts, schema, and migrations per lens.',
    },
    {
      title: 'Capture ingestion API',
      detail: 'Fastify routes enforcing the envelope contract + telemetry enrichment.',
    },
    {
      title: 'Task workbench',
      detail: 'UI for parsing photos/text into structured steps with skill + equipment mapping.',
    },
    {
      title: 'Inventory diff approvals',
      detail: 'Review lane where admins apply or reject environment diffs in bulk.',
    },
  ],
  lastUpdated: new Date().toISOString(),
};

import { z } from 'zod';

export const taskSummarySchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.string(),
  location: z.string().nullable(),
  totalSteps: z.number(),
  pendingSteps: z.number(),
  updatedAt: z.string(),
});

export const taskListSchema = z.array(taskSummarySchema);

export const createTaskInputSchema = z
  .object({
    environmentId: z.string().optional(),
    environmentSlug: z.string().optional(),
    locationId: z.string().optional(),
    title: z.string().min(1),
    description: z.string().optional(),
    steps: z
      .array(
        z.object({
          title: z.string().min(1),
          skillTags: z.array(z.string()).default([]),
          equipmentTags: z.array(z.string()).default([]),
        })
      )
      .default([]),
  })
  .refine(
    (data) => Boolean(data.environmentId || data.environmentSlug),
    'Either environmentId or environmentSlug is required'
  );

export type TaskSummary = z.infer<typeof taskSummarySchema>;
export type CreateTaskInput = z.infer<typeof createTaskInputSchema>;

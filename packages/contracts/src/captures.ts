import { z } from 'zod';

export const captureSummarySchema = z.object({
  id: z.string(),
  environmentId: z.string(),
  lensId: z.string().nullable(),
  sensorFidelity: z.string(),
  status: z.string(),
  location: z.string().nullable(),
  createdAt: z.string(),
});

export const captureListSchema = z.array(captureSummarySchema);

export const createCaptureInputSchema = z
  .object({
    environmentId: z.string().optional(),
    environmentSlug: z.string().optional(),
    locationId: z.string().optional(),
    entityId: z.string().optional(),
    sensorFidelity: z.enum(['FIRST_CLASS', 'SECOND_CLASS', 'THIRD_CLASS']).default('THIRD_CLASS'),
    envelopeMeta: z.record(z.any()),
    payload: z.record(z.any()),
  })
  .refine(
    (data) => Boolean(data.environmentId || data.environmentSlug),
    'Either environmentId or environmentSlug is required'
  );

export type CaptureSummary = z.infer<typeof captureSummarySchema>;
export type CreateCaptureInput = z.infer<typeof createCaptureInputSchema>;

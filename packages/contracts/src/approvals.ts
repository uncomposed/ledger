import { z } from 'zod';

export const approvalSummarySchema = z.object({
  id: z.string(),
  type: z.string(),
  state: z.string(),
  scope: z.string(),
  createdAt: z.string(),
});

export const approvalListSchema = z.array(approvalSummarySchema);

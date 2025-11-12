import { z } from 'zod';

export const inventoryItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.string().nullable(),
  quantity: z.number(),
  unit: z.string().nullable(),
  location: z.string().nullable(),
  updatedAt: z.string(),
});

export const inventoryListSchema = z.array(inventoryItemSchema);

export type InventoryItem = z.infer<typeof inventoryItemSchema>;

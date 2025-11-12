import { inventoryListSchema, type InventoryItem } from '@ledger/contracts';
import { buildWebUrl } from './api';

export async function fetchInventory(): Promise<InventoryItem[]> {
  try {
    const res = await fetch(buildWebUrl('/api/inventory'), { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`Failed to load inventory: ${res.status}`);
    }
    const data = await res.json();
    return inventoryListSchema.parse(data);
  } catch (error) {
    console.warn('Inventory fetch failed', error);
    return [];
  }
}

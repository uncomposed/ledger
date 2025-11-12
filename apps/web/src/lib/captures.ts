import { captureListSchema, type CaptureSummary } from '@ledger/contracts';
import { buildWebUrl } from './api';

export async function fetchCaptures(): Promise<CaptureSummary[]> {
  try {
    const res = await fetch(buildWebUrl('/api/captures'), { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`Failed to load captures: ${res.status}`);
    }
    const json = await res.json();
    return captureListSchema.parse(json);
  } catch (error) {
    console.warn('Capture fetch failed', error);
    return [];
  }
}

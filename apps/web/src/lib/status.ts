import { buildWebUrl } from './api';

type StatusPayload = {
  db: string;
  counts: Record<string, number>;
  timestamp: string;
};

export async function fetchStatus(): Promise<StatusPayload> {
  const fallback: StatusPayload = {
    db: 'unknown',
    counts: {
      environments: 0,
      locations: 0,
      entities: 0,
      captures: 0,
      tasks: 0,
      inventory: 0,
    },
    timestamp: new Date().toISOString(),
  };

  try {
    const res = await fetch(buildWebUrl('/api/status'), { cache: 'no-store' });
    if (!res.ok) {
      return fallback;
    }

    const json = (await res.json()) as StatusPayload;
    return json;
  } catch (error) {
    console.warn('Status fallback trigger', error);
    return fallback;
  }
}

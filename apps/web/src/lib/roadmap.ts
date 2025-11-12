import { defaultRoadmap, roadmapSchema, type RoadmapPayload } from '@ledger/contracts';
import { buildWebUrl } from './api';

export async function fetchRoadmap(): Promise<RoadmapPayload> {
  try {
    const response = await fetch(buildWebUrl('/api/roadmap'), {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch roadmap: ${response.status}`);
    }

    const data = await response.json();
    return roadmapSchema.parse(data);
  } catch (error) {
    console.warn('Falling back to default roadmap copy:', error);
    return { ...defaultRoadmap, lastUpdated: new Date().toISOString() };
  }
}

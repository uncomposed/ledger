'use server';

import { revalidatePath } from 'next/cache';
import { buildApiUrl } from '@/lib/api';

export async function createTask(formData: FormData) {
  const environmentId = formData.get('environmentId');
  const environmentSlug = formData.get('environmentSlug');
  const locationId = formData.get('locationId');
  const title = formData.get('title');
  const description = formData.get('description');
  const rawSteps = formData.get('steps');

  if ((typeof environmentId !== 'string' || environmentId.length === 0) && (typeof environmentSlug !== 'string' || environmentSlug.length === 0)) {
    throw new Error('environmentId or environmentSlug is required');
  }
  if (typeof title !== 'string' || title.length === 0) {
    throw new Error('title is required');
  }

  const steps = typeof rawSteps === 'string'
    ? rawSteps
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => ({
          title: line,
          skillTags: [],
          equipmentTags: [],
        }))
    : [];

  const payload = {
    environmentId: typeof environmentId === 'string' && environmentId.length > 0 ? environmentId : undefined,
    environmentSlug:
      typeof environmentSlug === 'string' && environmentSlug.length > 0 ? environmentSlug : undefined,
    locationId: typeof locationId === 'string' && locationId.length > 0 ? locationId : undefined,
    title,
    description: typeof description === 'string' && description.length > 0 ? description : undefined,
    steps,
  };

  const res = await fetch(buildApiUrl('/tasks'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    cache: 'no-store',
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to create task: ${text}`);
  }

  revalidatePath('/tasks');
}

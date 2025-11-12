'use server';

import { revalidatePath } from 'next/cache';
import { buildApiUrl } from '@/lib/api';

export async function createCapture(formData: FormData) {
  const environmentId = formData.get('environmentId');
  const environmentSlug = formData.get('environmentSlug');
  const locationId = formData.get('locationId');
  const sensorFidelity = formData.get('sensorFidelity');
  const payload = formData.get('payload');

  if (typeof environmentId !== 'string' || environmentId.length === 0) {
    throw new Error('environmentId is required');
  }

  const body = {
    environmentId: typeof environmentId === 'string' && environmentId.length > 0 ? environmentId : undefined,
    environmentSlug:
      typeof environmentSlug === 'string' && environmentSlug.length > 0 ? environmentSlug : undefined,
    locationId: typeof locationId === 'string' && locationId.length > 0 ? locationId : undefined,
    sensorFidelity:
      sensorFidelity === 'FIRST_CLASS' || sensorFidelity === 'SECOND_CLASS' || sensorFidelity === 'THIRD_CLASS'
        ? sensorFidelity
        : 'THIRD_CLASS',
    envelopeMeta: {
      submittedFrom: 'web-demo',
    },
    payload: {
      type: 'text',
      content: typeof payload === 'string' && payload.length > 0 ? payload : 'Sample capture',
    },
  };

  const res = await fetch(buildApiUrl('/captures'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to create capture: ${text}`);
  }

  revalidatePath('/captures');
}

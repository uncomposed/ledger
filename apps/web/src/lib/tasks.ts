import { taskListSchema, type TaskSummary } from '@ledger/contracts';
import { buildWebUrl } from './api';

export async function fetchTasks(): Promise<TaskSummary[]> {
  try {
    const res = await fetch(buildWebUrl('/api/tasks'), { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`Failed to load tasks: ${res.status}`);
    }

    const json = await res.json();
    return taskListSchema.parse(json);
  } catch (error) {
    console.warn('Task fetch failed', error);
    return [];
  }
}

import { approvalListSchema, type ApprovalSummary } from '@ledger/contracts';
import { buildWebUrl } from './api';

export async function fetchApprovals(): Promise<ApprovalSummary[]> {
  try {
    const res = await fetch(buildWebUrl('/api/approvals'), { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`Failed to load approvals: ${res.status}`);
    }
    const json = await res.json();
    return approvalListSchema.parse(json);
  } catch (error) {
    console.warn('Approval fetch failed', error);
    return [];
  }
}

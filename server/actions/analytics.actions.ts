'use server';

import { isTrafficRange } from '@/lib/analytics/range';
import { isAuthenticatedRequest } from '@/lib/api-auth';
import { getOverview } from '@/server/services/analytics.server';
import type { TrafficOverview } from '@/model/analytics/types';

type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

export async function getTrafficOverview(
  range: string
): Promise<ActionResult<TrafficOverview>> {
  if (!(await isAuthenticatedRequest())) {
    return { success: false, error: 'Unauthorized' };
  }
  if (!isTrafficRange(range)) {
    return { success: false, error: 'Invalid range' };
  }

  try {
    return { success: true, data: await getOverview(range) };
  } catch (error) {
    console.error('Error fetching traffic overview:', error);
    return { success: false, error: 'Failed to fetch traffic overview' };
  }
}

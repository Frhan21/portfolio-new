'use client';

import { getTrafficOverview } from '@/server/actions/analytics.actions';
import { useQuery } from '@tanstack/react-query';
import type { TrafficRange } from '@/lib/analytics/range';

export const useQueryTraffic = (range: TrafficRange) => {
  return useQuery({
    queryKey: ['traffic-overview', range],
    queryFn: () => getTrafficOverview(range),
    refetchInterval: 60_000,
  });
};

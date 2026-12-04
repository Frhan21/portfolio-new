'use client';

import { useState } from 'react';
import { AlertCircle, Clock, Eye, Globe2, Radio, Users } from 'lucide-react';

import { Skeleton } from '@/components/ui/skeleton';
import {
  RANGE_BUCKET,
  TRAFFIC_RANGES,
  type TrafficRange,
} from '@/lib/analytics/range';
import { useQueryTraffic } from './hooks/use-query-traffic';
import TopProjects from './top-projects';
import TrafficKpiCard from './traffic-kpi-card';
import TrafficTrendChart from './traffic-trend-chart';
import VisitorMap from './visitor-map';

const formatNumber = (value: number) => value.toLocaleString('id-ID');

const formatDuration = (ms: number) => {
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
};

const cardClass =
  'rounded-2xl border border-border/80 bg-[var(--dashboard-surface)] p-5 sm:p-6';

export default function TrafficOverview() {
  const [range, setRange] = useState<TrafficRange>('7d');
  const { data, isLoading, error } = useQueryTraffic(range);

  const overview = data?.success ? data.data : null;
  const loadError =
    error || (data && !data.success ? new Error(data.error) : null);

  return (
    <section aria-label="Website traffic analytics" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Website traffic
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight">
            Visitor analytics
          </h2>
        </div>
        <div
          className="flex items-center gap-1 rounded-xl border border-border/70 bg-[var(--dashboard-surface)] p-1"
          role="group"
          aria-label="Traffic date range"
        >
          {TRAFFIC_RANGES.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setRange(option)}
              aria-pressed={range === option}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                range === option
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {loadError && !isLoading && (
        <div
          className="flex items-start gap-3 rounded-xl border border-destructive/25 bg-destructive/5 p-4 text-sm text-destructive"
          role="alert"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <div>
            <p className="font-semibold">Traffic data could not be loaded</p>
            <p className="mt-0.5 text-destructive/80">
              Refresh the page to try again.
            </p>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-32 rounded-2xl" />
            ))}
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <Skeleton className="h-80 rounded-2xl" />
            <Skeleton className="h-80 rounded-2xl" />
          </div>
        </div>
      ) : overview ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <TrafficKpiCard
              label="Visitors"
              value={formatNumber(overview.summary.visitors)}
              hint={`${overview.range}`}
              icon={<Users className="h-4 w-4" />}
            />
            <TrafficKpiCard
              label="Views"
              value={formatNumber(overview.summary.views)}
              icon={<Eye className="h-4 w-4" />}
            />
            <TrafficKpiCard
              label="Avg visit duration"
              value={formatDuration(overview.summary.avgDurationMs)}
              icon={<Clock className="h-4 w-4" />}
            />
            <TrafficKpiCard
              label="Online now"
              value={formatNumber(overview.summary.onlineNow)}
              hint="last 5 min"
              icon={<Radio className="h-4 w-4" />}
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className={cardClass}>
              <h3 className="mb-4 text-sm font-semibold text-foreground">
                Traffic trend
              </h3>
              <TrafficTrendChart
                data={overview.trend}
                granularity={RANGE_BUCKET[range]}
              />
            </div>
            <div className={cardClass}>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Globe2 className="h-4 w-4 text-primary" />
                Visitor map
              </h3>
              <VisitorMap
                points={overview.points}
                countries={overview.countries}
              />
            </div>
          </div>

          <div className={cardClass}>
            <h3 className="mb-2 text-sm font-semibold text-foreground">
              Top projects
            </h3>
            <TopProjects items={overview.topProjects} />
          </div>
        </>
      ) : null}
    </section>
  );
}

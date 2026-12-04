'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { TrendBucket } from '@/lib/analytics/range';
import type { TrendPoint } from '@/model/analytics/types';

interface TrafficTrendChartProps {
  data: TrendPoint[];
  granularity: TrendBucket;
}

export default function TrafficTrendChart({
  data,
  granularity,
}: TrafficTrendChartProps) {
  const tickFormatter = (value: string) =>
    granularity === 'day' ? value.slice(5) : value.slice(11);

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
        >
          <defs>
            <linearGradient id="trafficViewsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
            </linearGradient>
            <linearGradient
              id="trafficVisitorsGrad"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="var(--chart-3)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="var(--chart-3)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tickFormatter={tickFormatter}
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
            minTickGap={24}
          />
          <YAxis
            allowDecimals={false}
            width={36}
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--dashboard-surface)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              fontSize: 12,
            }}
            labelStyle={{ color: 'var(--muted-foreground)' }}
          />
          <Area
            type="monotone"
            dataKey="views"
            name="Views"
            stroke="var(--chart-1)"
            strokeWidth={2}
            fill="url(#trafficViewsGrad)"
          />
          <Area
            type="monotone"
            dataKey="visitors"
            name="Visitors"
            stroke="var(--chart-3)"
            strokeWidth={2}
            fill="url(#trafficVisitorsGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

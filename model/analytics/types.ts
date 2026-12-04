import type { TrafficRange } from '@/lib/analytics/range';

export type TrafficSummary = {
  visitors: number;
  views: number;
  avgDurationMs: number;
  onlineNow: number;
};

export type TrendPoint = {
  date: string;
  visitors: number;
  views: number;
};

export type ProjectStat = {
  slug: string;
  title: string;
  views: number;
  visitors: number;
};

export type GeoPoint = {
  city: string | null;
  country: string | null;
  latitude: number;
  longitude: number;
  visitors: number;
};

export type CountryStat = {
  country: string;
  visitors: number;
};

export type TrafficOverview = {
  range: TrafficRange;
  summary: TrafficSummary;
  trend: TrendPoint[];
  topProjects: ProjectStat[];
  points: GeoPoint[];
  countries: CountryStat[];
};

export type TrafficRange = '1h' | '24h' | '7d' | '30d';

export const TRAFFIC_RANGES: TrafficRange[] = ['1h', '24h', '7d', '30d'];

export const RANGE_MS: Record<TrafficRange, number> = {
  '1h': 60 * 60 * 1000,
  '24h': 24 * 60 * 60 * 1000,
  '7d': 7 * 24 * 60 * 60 * 1000,
  '30d': 30 * 24 * 60 * 60 * 1000,
};

export type TrendBucket = 'minute' | 'hour' | 'day';

export const RANGE_BUCKET: Record<TrafficRange, TrendBucket> = {
  '1h': 'minute',
  '24h': 'hour',
  '7d': 'day',
  '30d': 'day',
};

export const BUCKET_STEP_MS: Record<TrendBucket, number> = {
  minute: 60 * 1000,
  hour: 60 * 60 * 1000,
  day: 24 * 60 * 60 * 1000,
};

// Format to_char PostgreSQL untuk tiap bucket (hasil kunci harus sama dengan bucketKey()).
export const BUCKET_SQL_FORMAT: Record<TrendBucket, string> = {
  minute: 'YYYY-MM-DD HH24:MI',
  hour: 'YYYY-MM-DD HH24:00',
  day: 'YYYY-MM-DD',
};

export function isTrafficRange(value: unknown): value is TrafficRange {
  return value === '1h' || value === '24h' || value === '7d' || value === '30d';
}

export function rangeStart(range: TrafficRange, now = new Date()): Date {
  return new Date(now.getTime() - RANGE_MS[range]);
}

// Kunci bucket (YYYY-MM-DD [HH:MM[:00]]) menurut zona Asia/Jakarta.
export function bucketKey(date: Date, bucket: TrendBucket): string {
  const day = jakartaDayKey(date);
  if (bucket === 'day') return day;
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
  return bucket === 'hour' ? `${day} ${time.slice(0, 2)}:00` : `${day} ${time}`;
}

// Kunci hari (YYYY-MM-DD) menurut zona Asia/Jakarta, konsisten dengan agregasi SQL.
export function jakartaDayKey(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

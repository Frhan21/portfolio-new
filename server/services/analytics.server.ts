import crypto from 'crypto';

import * as AnalyticsRepository from '@/server/repositories/analytics.repository';
import type { GeoInfo } from '@/lib/analytics/geo';
import { SESSION_IDLE_MS, UUID_RE } from '@/lib/analytics/identity';
import { extractProjectSlug } from '@/lib/analytics/path';
import {
  BUCKET_SQL_FORMAT,
  BUCKET_STEP_MS,
  bucketKey,
  RANGE_BUCKET,
  RANGE_MS,
  rangeStart,
  type TrafficRange,
} from '@/lib/analytics/range';
import type {
  CountryStat,
  GeoPoint,
  ProjectStat,
  TrafficOverview,
  TrendPoint,
} from '@/model/analytics/types';

const RETENTION_DAYS = 90;
const DEDUPE_WINDOW_MS = 2000;
const MAX_DURATION_MS = 30 * 60 * 1000;
const CLEANUP_PROBABILITY = 0.01;

export type TrackInput = {
  path: string;
  referrer: string | null;
  visitorIdCookie: string | null;
  sessionIdCookie: string | null;
  geo: GeoInfo;
  device: string | null;
  browser: string | null;
  os: string | null;
};

export type TrackResult = {
  visitorId: string;
  sessionId: string;
  pageViewId: string;
};

export async function trackPageView(
  input: TrackInput
): Promise<TrackResult | null> {
  const now = new Date();

  // 1. Visitor: pakai cookie bila valid, selain itu buat baru.
  let visitorId = input.visitorIdCookie;
  if (visitorId && UUID_RE.test(visitorId)) {
    await AnalyticsRepository.upsertVisitor(visitorId, now);
  } else {
    visitorId = crypto.randomUUID();
    await AnalyticsRepository.createVisitor(visitorId, now);
  }

  // 2. Sesi: reuse bila masih dalam window idle 30 menit.
  let sessionId = input.sessionIdCookie;
  let sessionExpired = true;
  if (sessionId && UUID_RE.test(sessionId)) {
    const existing = await AnalyticsRepository.findSession(sessionId);
    if (
      existing &&
      now.getTime() - existing.lastSeenAt.getTime() < SESSION_IDLE_MS
    ) {
      sessionExpired = false;
      await AnalyticsRepository.touchSession(existing.id, now);
    }
  }

  if (!sessionId || sessionExpired) {
    sessionId = crypto.randomUUID();
    await AnalyticsRepository.createSession({
      id: sessionId,
      visitorId,
      country: input.geo.country,
      region: input.geo.region,
      city: input.geo.city,
      latitude: input.geo.latitude,
      longitude: input.geo.longitude,
      timezone: input.geo.timezone,
      device: input.device,
      browser: input.browser,
      os: input.os,
      referrer: input.referrer,
      entryPath: input.path,
      lastSeenAt: now,
    });
  }

  // 3. Dedupe: satu pageview per (sesi, path) dalam 2 detik.
  const recent = await AnalyticsRepository.findRecentPageView(
    sessionId,
    input.path,
    new Date(now.getTime() - DEDUPE_WINDOW_MS)
  );
  if (recent) {
    return { visitorId, sessionId, pageViewId: recent.id };
  }

  const pageViewId = crypto.randomUUID();
  const projectSlug = extractProjectSlug(input.path);
  await AnalyticsRepository.createPageView({
    id: pageViewId,
    sessionId,
    visitorId,
    path: input.path,
    title: projectSlug,
    referrer: input.referrer,
  });

  // 4. Cleanup oportunistik (retensi 90 hari), 1% dari request.
  if (Math.random() < CLEANUP_PROBABILITY) {
    try {
      await AnalyticsRepository.cleanupOlderThan(
        new Date(now.getTime() - RETENTION_DAYS * 24 * 60 * 60 * 1000)
      );
    } catch (error) {
      console.error('Analytics cleanup failed:', error);
    }
  }

  return { visitorId, sessionId, pageViewId };
}

export async function recordPageViewDuration(
  pageViewId: string,
  durationMs: number
): Promise<boolean> {
  const safeDuration = Math.min(
    Math.max(Math.round(durationMs), 0),
    MAX_DURATION_MS
  );
  const pageView = await AnalyticsRepository.findPageViewSession(pageViewId);
  if (!pageView) return false;

  await AnalyticsRepository.extendPageViewDuration(pageViewId, safeDuration);
  await AnalyticsRepository.recomputeSessionDuration(
    pageView.sessionId,
    new Date()
  );
  return true;
}

export async function getOverview(
  range: TrafficRange
): Promise<TrafficOverview> {
  const start = rangeStart(range);
  const onlineCutoff = new Date(Date.now() - 5 * 60 * 1000);
  const bucket = RANGE_BUCKET[range];

  const [summaryRows, trendRows, pathStats, geoRows, countryRows, projects] =
    await Promise.all([
      AnalyticsRepository.findSummary(start, onlineCutoff),
      AnalyticsRepository.findTrend(start, bucket, BUCKET_SQL_FORMAT[bucket]),
      AnalyticsRepository.findProjectPathStats(start),
      AnalyticsRepository.findGeoPoints(start),
      AnalyticsRepository.findCountryStats(start),
      AnalyticsRepository.findProjectSlugTitle(),
    ]);

  const summary = summaryRows[0] ?? {
    visitors: 0,
    views: 0,
    avg_duration: 0,
    online_now: 0,
  };

  // Lengkapi bucket kosong (menit/jam/hari) agar tren kontinu.
  const trendByKey = new Map(trendRows.map((row) => [row.day, row]));
  const stepMs = BUCKET_STEP_MS[bucket];
  const bucketCount = Math.round(RANGE_MS[range] / stepMs);
  const trend: TrendPoint[] = [];
  for (let i = bucketCount - 1; i >= 0; i--) {
    const key = bucketKey(new Date(Date.now() - i * stepMs), bucket);
    const row = trendByKey.get(key);
    trend.push({
      date: key,
      visitors: row?.visitors ?? 0,
      views: row?.views ?? 0,
    });
  }

  const titleBySlug = new Map(
    projects
      .filter((project) => project.slug)
      .map((project) => [project.slug as string, project.title])
  );

  const topProjects: ProjectStat[] = pathStats
    .map((row) => {
      const slug = row.path.replace(/^\/projects\//, '');
      return {
        slug,
        title: titleBySlug.get(slug) ?? slug,
        views: row.views,
        visitors: row.visitors,
      };
    })
    .filter((row) => titleBySlug.has(row.slug));

  const points: GeoPoint[] = geoRows.map((row) => ({
    city: row.city,
    country: row.country,
    latitude: row.latitude,
    longitude: row.longitude,
    visitors: row.visitors,
  }));

  const countries: CountryStat[] = countryRows.map((row) => ({
    country: row.country,
    visitors: row.visitors,
  }));

  return {
    range,
    summary: {
      visitors: summary.visitors,
      views: summary.views,
      avgDurationMs: summary.avg_duration,
      onlineNow: summary.online_now,
    },
    trend,
    topProjects,
    points,
    countries,
  };
}

import prisma from '@/lib/prisma';

export const upsertVisitor = (id: string, now: Date) =>
  prisma.visitor.upsert({
    where: { id },
    update: { lastSeen: now },
    create: { id, lastSeen: now },
  });

export const createVisitor = (id: string, now: Date) =>
  prisma.visitor.create({ data: { id, lastSeen: now } });

export const findSession = (id: string) =>
  prisma.visitSession.findUnique({ where: { id } });

export const createSession = (data: {
  id: string;
  visitorId: string;
  country: string | null;
  region: string | null;
  city: string | null;
  latitude: number | null;
  longitude: number | null;
  timezone: string | null;
  device: string | null;
  browser: string | null;
  os: string | null;
  referrer: string | null;
  entryPath: string;
  lastSeenAt: Date;
}) => prisma.visitSession.create({ data });

export const touchSession = (id: string, now: Date) =>
  prisma.visitSession.update({ where: { id }, data: { lastSeenAt: now } });

export const createPageView = (data: {
  id: string;
  sessionId: string;
  visitorId: string;
  path: string;
  title: string | null;
  referrer: string | null;
}) => prisma.pageView.create({ data });

export const findRecentPageView = (
  sessionId: string,
  path: string,
  since: Date
) =>
  prisma.pageView.findFirst({
    where: { sessionId, path, createdAt: { gte: since } },
    select: { id: true },
    orderBy: { createdAt: 'desc' },
  });

export const extendPageViewDuration = (id: string, durationMs: number) =>
  prisma.pageView.updateMany({
    where: { id, durationMs: { lt: durationMs } },
    data: { durationMs },
  });

export const findPageViewSession = (id: string) =>
  prisma.pageView.findUnique({
    where: { id },
    select: { sessionId: true },
  });

export const recomputeSessionDuration = async (
  sessionId: string,
  now: Date
) => {
  const agg = await prisma.pageView.aggregate({
    _sum: { durationMs: true },
    where: { sessionId },
  });
  await prisma.visitSession.update({
    where: { id: sessionId },
    data: { durationMs: agg._sum.durationMs ?? 0, lastSeenAt: now },
  });
};

export const cleanupOlderThan = async (cutoff: Date) => {
  await prisma.pageView.deleteMany({ where: { createdAt: { lt: cutoff } } });
  await prisma.visitSession.deleteMany({
    where: { lastSeenAt: { lt: cutoff } },
  });
  await prisma.visitor.deleteMany({ where: { lastSeen: { lt: cutoff } } });
};

export type SummaryRow = {
  visitors: number;
  views: number;
  avg_duration: number;
  online_now: number;
};

export const findSummary = (start: Date, onlineCutoff: Date) =>
  prisma.$queryRaw<SummaryRow[]>`
    SELECT
      (SELECT COUNT(DISTINCT "visitorId")::int FROM page_views WHERE "createdAt" >= ${start}) AS visitors,
      (SELECT COUNT(*)::int FROM page_views WHERE "createdAt" >= ${start}) AS views,
      (SELECT COALESCE(ROUND(AVG(s.total))::int, 0) FROM (
         SELECT SUM("durationMs") AS total FROM visit_sessions WHERE "startedAt" >= ${start} GROUP BY id
       ) s) AS avg_duration,
      (SELECT COUNT(*)::int FROM visit_sessions WHERE "lastSeenAt" >= ${onlineCutoff}) AS online_now
  `;

export type TrendRow = { day: string; visitors: number; views: number };

export const findTrend = (start: Date, bucket: string, format: string) =>
  prisma.$queryRaw<TrendRow[]>`
    SELECT to_char(date_trunc(${bucket}::text, "createdAt" AT TIME ZONE 'Asia/Jakarta'), ${format}::text) AS day,
           COUNT(DISTINCT "visitorId")::int AS visitors,
           COUNT(*)::int AS views
    FROM page_views
    WHERE "createdAt" >= ${start}
    GROUP BY 1
    ORDER BY 1
  `;

export type PathStatRow = { path: string; views: number; visitors: number };

export const findProjectPathStats = (start: Date) =>
  prisma.$queryRaw<PathStatRow[]>`
    SELECT path, COUNT(*)::int AS views, COUNT(DISTINCT "visitorId")::int AS visitors
    FROM page_views
    WHERE "createdAt" >= ${start} AND path LIKE '/projects/%' AND path <> '/projects'
    GROUP BY path
    ORDER BY views DESC
    LIMIT 5
  `;

export type GeoPointRow = {
  city: string | null;
  country: string | null;
  latitude: number;
  longitude: number;
  visitors: number;
};

export const findGeoPoints = (start: Date) =>
  prisma.$queryRaw<GeoPointRow[]>`
    SELECT city, country,
           AVG(latitude)::float8 AS latitude,
           AVG(longitude)::float8 AS longitude,
           COUNT(DISTINCT "visitorId")::int AS visitors
    FROM visit_sessions
    WHERE "startedAt" >= ${start} AND latitude IS NOT NULL AND longitude IS NOT NULL
    GROUP BY city, country
    ORDER BY visitors DESC
    LIMIT 50
  `;

export type CountryRow = { country: string; visitors: number };

export const findCountryStats = (start: Date) =>
  prisma.$queryRaw<CountryRow[]>`
    SELECT COALESCE(country, 'Unknown') AS country,
           COUNT(DISTINCT "visitorId")::int AS visitors
    FROM visit_sessions
    WHERE "startedAt" >= ${start}
    GROUP BY 1
    ORDER BY 2 DESC
    LIMIT 8
  `;

export const findProjectSlugTitle = () =>
  prisma.project.findMany({ select: { slug: true, title: true } });

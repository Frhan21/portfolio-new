import { NextRequest, NextResponse, userAgent } from 'next/server';

import {
  SESSION_COOKIE,
  SESSION_COOKIE_MAX_AGE,
  UUID_RE,
  VISITOR_COOKIE,
  VISITOR_COOKIE_MAX_AGE,
} from '@/lib/analytics/identity';
import { parseGeoHeaders } from '@/lib/analytics/geo';
import { isTrackablePath, normalizePath } from '@/lib/analytics/path';
import { trackPageView } from '@/server/services/analytics.server';

export const runtime = 'nodejs';

function noContent() {
  return new NextResponse(null, { status: 204 });
}

function isSameOrigin(req: NextRequest) {
  const site = req.headers.get('sec-fetch-site');
  return !site || ['same-origin', 'same-site', 'none'].includes(site);
}

export async function POST(req: NextRequest) {
  try {
    // Analytics gagal senyap: jangan pernah ganggu halaman publik.
    const { isBot, device, browser, os } = userAgent(req);
    if (isBot || !isSameOrigin(req)) return noContent();

    const body = (await req.json().catch(() => null)) as {
      path?: unknown;
      referrer?: unknown;
    } | null;
    if (!body) return noContent();

    const path = normalizePath(body.path);
    if (!path || !isTrackablePath(path)) return noContent();

    const referrer =
      typeof body.referrer === 'string' && body.referrer.length > 0
        ? body.referrer.slice(0, 512)
        : null;

    const visitorIdCookie = req.cookies.get(VISITOR_COOKIE)?.value ?? null;
    const sessionIdCookie = req.cookies.get(SESSION_COOKIE)?.value ?? null;

    const result = await trackPageView({
      path,
      referrer,
      visitorIdCookie:
        visitorIdCookie && UUID_RE.test(visitorIdCookie)
          ? visitorIdCookie
          : null,
      sessionIdCookie:
        sessionIdCookie && UUID_RE.test(sessionIdCookie)
          ? sessionIdCookie
          : null,
      geo: parseGeoHeaders(req.headers),
      device: device.type ?? 'desktop',
      browser: browser.name ?? null,
      os: os.name ?? null,
    });
    if (!result) return noContent();

    const response = NextResponse.json({ pageViewId: result.pageViewId });
    const cookieOptions = {
      httpOnly: true,
      sameSite: 'lax' as const,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    };
    response.cookies.set(VISITOR_COOKIE, result.visitorId, {
      ...cookieOptions,
      maxAge: VISITOR_COOKIE_MAX_AGE,
    });
    response.cookies.set(SESSION_COOKIE, result.sessionId, {
      ...cookieOptions,
      maxAge: SESSION_COOKIE_MAX_AGE,
    });
    return response;
  } catch (error) {
    console.error('Error tracking pageview:', error);
    return noContent();
  }
}

import { NextRequest, NextResponse } from 'next/server';

import { UUID_RE } from '@/lib/analytics/identity';
import { recordPageViewDuration } from '@/server/services/analytics.server';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as {
      pageViewId?: unknown;
      durationMs?: unknown;
    } | null;
    const pageViewId =
      typeof body?.pageViewId === 'string' && UUID_RE.test(body.pageViewId)
        ? body.pageViewId
        : null;
    const durationMs =
      typeof body?.durationMs === 'number' && Number.isFinite(body.durationMs)
        ? body.durationMs
        : NaN;
    if (!pageViewId || !Number.isFinite(durationMs)) {
      return new NextResponse(null, { status: 204 });
    }

    await recordPageViewDuration(pageViewId, durationMs);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error('Error tracking duration:', error);
    return new NextResponse(null, { status: 204 });
  }
}

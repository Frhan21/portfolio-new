import { describe, expect, it } from 'vitest';

import { bucketKey, isTrafficRange, RANGE_BUCKET, rangeStart } from './range';

describe('isTrafficRange', () => {
  it('menerima 1h/24h/7d/30d dan menolak lainnya', () => {
    expect(isTrafficRange('1h')).toBe(true);
    expect(isTrafficRange('24h')).toBe(true);
    expect(isTrafficRange('7d')).toBe(true);
    expect(isTrafficRange('30d')).toBe(true);
    expect(isTrafficRange('1d')).toBe(false);
    expect(isTrafficRange(undefined)).toBe(false);
  });
});

describe('rangeStart', () => {
  it('menghitung awal window per range', () => {
    const now = new Date('2026-01-01T12:00:00Z');
    expect(rangeStart('1h', now).getTime()).toBe(now.getTime() - 3_600_000);
    expect(rangeStart('24h', now).getTime()).toBe(now.getTime() - 86_400_000);
  });
});

describe('bucketKey', () => {
  it('memotong menit, jam, dan hari menurut Asia/Jakarta', () => {
    const at0730Wib = new Date('2026-01-01T00:30:00Z'); // 07:30 WIB
    expect(bucketKey(at0730Wib, 'minute')).toBe('2026-01-01 07:30');
    expect(bucketKey(at0730Wib, 'hour')).toBe('2026-01-01 07:00');
    expect(bucketKey(at0730Wib, 'day')).toBe('2026-01-01');
  });
});

describe('RANGE_BUCKET', () => {
  it('memetakan range ke granularitas tren', () => {
    expect(RANGE_BUCKET['1h']).toBe('minute');
    expect(RANGE_BUCKET['24h']).toBe('hour');
    expect(RANGE_BUCKET['7d']).toBe('day');
    expect(RANGE_BUCKET['30d']).toBe('day');
  });
});

import { describe, expect, it } from 'vitest';

import { parseGeoHeaders } from './geo';

function headersWith(entries: Record<string, string>) {
  return new Headers(entries);
}

describe('parseGeoHeaders', () => {
  it('membaca header geo Vercel dan decode kota', () => {
    const geo = parseGeoHeaders(
      headersWith({
        'x-vercel-ip-country': 'ID',
        'x-vercel-ip-country-region': 'JK',
        'x-vercel-ip-city': 'Jakarta%20Selatan',
        'x-vercel-ip-latitude': '-6.2146',
        'x-vercel-ip-longitude': '106.8451',
        'x-vercel-ip-timezone': 'Asia/Jakarta',
      })
    );

    expect(geo).toEqual({
      country: 'ID',
      region: 'JK',
      city: 'Jakarta Selatan',
      latitude: -6.2146,
      longitude: 106.8451,
      timezone: 'Asia/Jakarta',
    });
  });

  it('mengembalikan null untuk header kosong (lokal dev) dan angka tidak valid', () => {
    const geo = parseGeoHeaders(
      headersWith({
        'x-vercel-ip-latitude': 'bukan-angka',
      })
    );

    expect(geo).toEqual({
      country: null,
      region: null,
      city: null,
      latitude: null,
      longitude: null,
      timezone: null,
    });
  });

  it('toleran terhadap kota yang tidak valid sebagai URI component', () => {
    const geo = parseGeoHeaders(headersWith({ 'x-vercel-ip-city': '%ZZ' }));
    expect(geo.city).toBe('%ZZ');
  });
});

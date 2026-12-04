export type GeoInfo = {
  country: string | null;
  region: string | null;
  city: string | null;
  latitude: number | null;
  longitude: number | null;
  timezone: string | null;
};

function decodeHeader(value: string | null): string | null {
  if (!value) return null;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function toNumber(value: string | null): number | null {
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

// Header geo bawaan Vercel (x-vercel-ip-*). Kosong saat lokal dev.
export function parseGeoHeaders(headers: Headers): GeoInfo {
  return {
    country: decodeHeader(headers.get('x-vercel-ip-country')),
    region: decodeHeader(headers.get('x-vercel-ip-country-region')),
    city: decodeHeader(headers.get('x-vercel-ip-city')),
    latitude: toNumber(headers.get('x-vercel-ip-latitude')),
    longitude: toNumber(headers.get('x-vercel-ip-longitude')),
    timezone: headers.get('x-vercel-ip-timezone'),
  };
}

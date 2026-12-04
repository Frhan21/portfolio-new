'use client';

import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from 'react-simple-maps';
import type { CountryStat, GeoPoint } from '@/model/analytics/types';

const GEO_URL = '/geo/countries-110m.json';

interface VisitorMapProps {
  points: GeoPoint[];
  countries: CountryStat[];
}

export default function VisitorMap({ points, countries }: VisitorMapProps) {
  const maxVisitors = Math.max(1, ...points.map((point) => point.visitors));

  return (
    <div className="space-y-4">
      <div className="h-64 w-full overflow-hidden rounded-xl border border-border/60 bg-[var(--muted)]/40">
        <ComposableMap
          projectionConfig={{ scale: 140 }}
          width={800}
          height={400}
          className="h-full w-full"
          aria-label="World map of visitor locations"
          role="img"
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="var(--muted)"
                  stroke="var(--border)"
                  strokeWidth={0.5}
                />
              ))
            }
          </Geographies>
          {points.map((point, index) => (
            <Marker
              key={`${point.latitude}-${point.longitude}-${index}`}
              coordinates={[point.longitude, point.latitude]}
            >
              <circle
                r={2 + 6 * Math.sqrt(point.visitors / maxVisitors)}
                fill="var(--chart-1)"
                fillOpacity={0.75}
                stroke="var(--chart-5)"
                strokeWidth={1}
              />
              <title>
                {[point.city, point.country].filter(Boolean).join(', ')} —{' '}
                {point.visitors} visitors
              </title>
            </Marker>
          ))}
        </ComposableMap>
      </div>

      <div className="flex flex-wrap gap-2">
        {countries.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Belum ada data lokasi visitor.
          </p>
        ) : (
          countries.slice(0, 6).map((item) => (
            <span
              key={item.country}
              className="rounded-full border border-border/70 bg-[var(--muted)]/50 px-3 py-1 text-xs text-muted-foreground"
            >
              {item.country} · {item.visitors}
            </span>
          ))
        )}
      </div>
    </div>
  );
}

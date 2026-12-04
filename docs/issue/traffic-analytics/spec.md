# Traffic analytics

## Goal

Statistik kunjungan minimalis (ala WP Statistics) di bagian atas halaman Overview dashboard, tanpa layanan pihak ketiga.

## Behaviour

- Halaman publik (semua kecuali `/dashboard*`, `/login`, `/register`, `/api*`) mencatat pageview via `POST /api/v1/track` dari komponen client (`SiteTracker` di root layout).
- Identitas visitor memakai cookie first-party `pv_vid` (1 tahun); sesi memakai cookie `pv_sid` yang diperbarui setiap pageview dan kedaluwarsa setelah idle 30 menit.
- Geo (negara/region/kota/lat/long/timezone) dibaca dari header Vercel (`x-vercel-ip-*`); saat lokal kosong dan disimpan `null`.
- Bot (`userAgent().isBot`), request non same-origin, dan path yang tidak trackable ditolak dengan 204.
- Durasi per halaman dikirim sekali saat `visibilitychange → hidden` / `pagehide` via `navigator.sendBeacon` ke `POST /api/v1/track/duration`; durasi sesi = jumlah durasi pageview.
- Dedupe: satu pageview per (sesi, path) dalam window 2 detik.
- Tidak ada IP mentah yang disimpan. Data lebih tua dari 90 hari dihapus secara oportunistik (1% request tracking).
- Overview dashboard menampilkan: KPI (visitors, views, avg visit duration, online now), tren dengan range last hour / 24 hours / 7 days / 30 days (recharts), peta sebaran visitor (react-simple-maps + topojson `public/geo/countries-110m.json`), dan Top Projects (views/visitors per slug).
- Data overview hanya diakses lewat server action `getTrafficOverview` yang mewajibkan auth.
- Semua kegagalan tracking bersifat silent (204) agar tidak mengganggu halaman publik.

## Database

Tabel `visitors`, `visit_sessions`, `page_views` via model Prisma + migrasi `20261126120000_add_analytics`. Index pada `createdAt`, `path`, `visitorId`, `sessionId`, `lastSeenAt`, `startedAt`. Agregasi memakai raw SQL (`$queryRaw`) dengan bucket hari zona `Asia/Jakarta`.

## Verification seam

Vitest menguji helper murni (`normalizePath`, `isTrackablePath`, `extractProjectSlug`, `parseGeoHeaders`). Endpoint diverifikasi manual lewat HTTP smoke test ke DB lokal; agregasi diverifikasi lewat query langsung ke tabel.

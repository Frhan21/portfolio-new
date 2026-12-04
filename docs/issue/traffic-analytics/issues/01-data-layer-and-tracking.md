# 01: Data layer & tracking pipeline

**What to build:** Tabel analytics (visitors, visit_sessions, page_views), endpoint tracking publik, dan tracker client di halaman publik.

**Blocked by:** None

**Status:** resolved

- [x] Model Prisma `Visitor`, `VisitSession`, `PageView` + migrasi `20261126120000_add_analytics` di-apply.
- [x] `POST /api/v1/track`: bot & non same-origin ditolak, path dinormalisasi, visitor/session via cookie `pv_vid`/`pv_sid` (idle 30 menit), geo dari header Vercel, dedupe 2 detik.
- [x] `POST /api/v1/track/duration`: durasi per halaman via sendBeacon, clamp 30 menit, durasi sesi = jumlah pageview.
- [x] Tanpa IP mentah; cleanup oportunistik retensi 90 hari (1% request).
- [x] Kegagalan tracking senyap (204) dan tidak mengganggu halaman publik.
- [x] `SiteTracker` terpasang di root layout, melewati `/dashboard`, `/login`, `/register`, `/api`.
- [x] Smoke test HTTP: track 200 + durasi 204; baris visitors/visit_sessions/page_views terisi benar.

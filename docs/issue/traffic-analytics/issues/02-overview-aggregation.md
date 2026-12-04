# 02: Agregasi & API overview

**What to build:** Query agregasi traffic (summary, tren, per project, geo) dan server action terlindungi auth untuk dashboard.

**Blocked by:** 01

**Status:** resolved

- [x] `analytics.repository` dengan `$queryRaw`: summary (visitors/views/avg duration/online now), tren per range (1h→menit, 24h→jam, 7d/30d→hari via `date_trunc` berparameter), top 5 project path, titik geo (avg lat/long per kota), statistik negara.
- [x] Bucket memakai zona `Asia/Jakarta`; bucket kosong dilengkapi agar tren kontinu.
- [x] Top project dipetakan slug → judul `projects` saat query time.
- [x] Server action `getTrafficOverview(range)` menolak request tanpa auth dan range tidak valid.
- [x] Retensi & index terverifikasi lewat migrasi (createdAt, path, visitorId, sessionId, lastSeenAt, startedAt).

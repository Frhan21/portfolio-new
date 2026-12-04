# 03: Overview UI

**What to build:** Widget traffic di bagian atas halaman Overview dashboard: KPI, tren chart, peta visitor, dan top projects.

**Blocked by:** 02

**Status:** resolved

- [x] `TrafficOverview` dirender di atas `DashboardStat` dengan toggle range 1h/24h/7d/30d dan refetch 60 detik (online now).
- [x] 4 KPI card: Visitors, Views, Avg visit duration, Online now.
- [x] Tren: recharts area chart dua seri (views, visitors) dengan token warna `--chart-*`.
- [x] Peta: react-simple-maps + topojson `public/geo/countries-110m.json`, marker bubble skala jumlah visitor per kota, daftar negara sebagai chip.
- [x] Top projects: daftar 5 teratas dengan views & visitors.
- [x] Skeleton loading, banner error, dark mode memakai token dashboard yang ada.
- [x] Vitest (33 pass), ESLint (0 error), `next build` sukses.

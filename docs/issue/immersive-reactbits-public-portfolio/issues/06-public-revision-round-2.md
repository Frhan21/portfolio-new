# 06: Public design revision round 2

**What to build:** User feedback revisions: restore centered hero with floating tech icons and True Focus headline (no WebGL), mirror about layout (text left / portrait right), vertical opposite-direction tool marquee, immersive service cards replacing folders, connected experience timeline, vertical certificate marquee (all items), entrance animations everywhere, Terminal wordmark, immersive chatbot with staged loading and typing, professional grid background, fixed detail-page media/text widths, narrower content container, theme-adaptive immersive preloader, parallax/smooth scrolling.

**Blocked by:** None

**Status:** resolved

## Comments

Implemented & verified in browser (desktop + 390px mobile, light/dark, reduced motion): hero centered with float chips + True Focus + RotatingText + parallax; About copy-left/portrait-right; service cards replace folders; tools 4-column vertical marquee with opposite directions & varied durations (static chip stack under reduced motion); certificate vertical marquee (all items, duplicated track for seamless loop, pause on hover); experience timeline with orange gradient line + nodes; chatbot staged pending ("Mencari jawaban…" → "Membaca konteks…" → "Menemukan jawaban…") + typewriter answers + gradient pulse-ring launcher; theme-adaptive preloader (Terminal monogram, grid, orange progress bar, shared `--public-*` tokens promoted to `:root`); detail page text column matches thumbnail width. Removed HeroScene, FlexCarousel, Folder sources. Entrance `Reveal` component applied across sections/cards. lint 0 errors, tsc clean, 41 tests pass, production build passes, 0 console errors.

Round 3 additions (verified in browser): tools header kiri + marquee kanan berdampingan di desktop (`.tools-layout`, 3 kolom chip lebih ringkas); FAQ & contact diperbaiki — header (badge + heading + deskripsi) kini stack di kolom kiri sehingga tidak lagi satu kata per baris; scroll effects ditambah: Lenis smooth scroll + `Parallax` scroll-driven (portrait About & certificate marquee) + `ChipParallax` depth drift pada floating chips hero; halaman `/certificate` diganti grid 2 kolom semua sertifikat (marquee hanya di homepage). Dashboard audit (subagent): 9 file dashboard diperbaiki (tombol delete invisible, tags JSON mentah, CV section mobile, sticky kolom aksi tabel mobile, touch target 44px) — lint/tsc bersih, tanpa commit.

Round 4 (verified in browser, lint/tsc/41 tests/build pass): (1) nav anchor kini glide mulus ke section — Next App Router mengintersepsi klik `<a href="#">` dan scroll instan, jadi `SmoothScroll` memasang capture-phase click handler yang memanggil `lenis.scrollTo` (menghormati scroll-margin-top, update hash via pushState); navbar hash links diubah ke `<a>` polos. (2) `.tools-layout` side-by-side dipertahankan sampai 700px (sebelumnya 800px). (3) Dashboard di-restyle senada palet publik: token `.dashboard-shell` (dan `.auth-shell` baru untuk login/register) kini mirror `--public-*` (light cool #f7f8f7/#ffffff, dark navy #0c1115/#121c23, border/line senada), sidebar light di light theme & navy di dark theme via token `--dash-side-*`, engineering-grid backdrop publik ditambahkan ke canvas dashboard, halaman login/register + form input/button di-restyle (terminal badge, caret oranye, CTA oranye). Verifikasi: desktop 1440 + mobile 390, light + dark, 0 horizontal overflow, 0 console error.

Round 4b: section certificate homepage kini flex juga — heading (badge + "Always a student." + deskripsi + tombol All certificates) di kolom kiri, marquee vertikal di kanan (`.certificates-layout` 0.55fr/1.45fr, stack ≤700px). lint/tsc/41 tests/build lulus.

- [x] Hero restored to centered layout with floating icons; True Focus headline; no 3D canvas
- [x] About mirrored; services as immersive cards; tools vertical marquee alternating directions
- [x] Certificates vertical marquee with all items; experience timeline connected by line
- [x] Chatbot staged loading + typewriter answers + immersive launcher
- [x] Preloader theme-adaptive; grid background; narrower container; detail media widths fixed
- [x] Reduced motion, keyboard and both themes verified; lint/tsc/tests/build pass

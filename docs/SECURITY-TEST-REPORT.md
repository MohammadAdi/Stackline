# Laporan verifikasi keamanan

## Lingkup

Build lokal Next.js 16.5.3, Node.js 24, TypeScript 5 dan Chromium headless. Formulir memakai identitas fiktif. Semua panggilan penyedia dalam tes handler digantikan fungsi simulasi dalam proses. Tes HTTP hanya memakai aplikasi lokal. Audit npm menggunakan registry paket. Tidak ada tes ke sistem produksi eksternal, penggunaan token produksi, audit independen atau pengujian penetrasi.

## Hasil

| Pemeriksaan | Hasil dan bukti |
|---|---|
| npm run build, npm run typecheck | Lulus. Halaman dinamis dan Route Handler terkompilasi |
| npm run test:security | Lulus. 50 pemeriksaan request pada handler yang dikompilasi dan tes tambahan dengan provider simulasi |
| Validasi dan penolakan | Lulus untuk contoh field tambahan, tipe salah, enum, panjang, email, nomor telepon, salary, markup, formula, domain URL, versi, honeypot, JSON rusak, tipe media, cookie dan origin |
| Ukuran dan akses | 413 untuk header dan stream lebih dari 16 KiB, 403 untuk asal yang ditolak, 503 saat identitas ingress tidak tersedia |
| Batas dan duplikat | Mock mengembalikan 429 pada percobaan keenam per email di masing-masing formulir. Dua permintaan identik paralel menghasilkan 204 dan 409. Setelah kegagalan penerima 502, pengulangan menghasilkan 409 |
| Anti-bot dan provider | Simulasi menolak challenge gagal, hostname dan action salah. Gangguan Redis menutup jalur. Signature dan atribut permintaan diperiksa di mock penerima |
| Consent | False atau hilang ditolak untuk pemrosesan wajib. Scope opsional, timestamp, versi dan penolakan berbagi default diperiksa pada payload mock. Tidak ada bukti persistensi eksternal |
| Privasi respons dan log | Body kosong, no-store, enam kolom log yang diizinkan dan pemeriksaan string fiktif dalam log test. Tidak mencakup log platform |
| npm run test:preview | Lulus. Nonce segar dan cocok di HTML, header, noindex, POST 404 dan metode lain 405 untuk dua formulir serta rute tidak dikenal. Tanpa grant CORS. GET /api/candidates 404 |
| Pemisahan rahasia | Sebelas chunk JavaScript dan HTML diperiksa terhadap nama konfigurasi privat dan jalur verifikasi. Tidak ada kecocokan. Bukan bukti universal absennya semua jenis kebocoran |
| npm test | Lulus pada 1440×900, 1280×800, 768×1024, 390×844. Menu, tab, tautan, form, checkbox, fokus, overflow, tidak ada request non-GET atau origin luar, localStorage dan sessionStorage kosong. Delapan PNG disimpan. Capture modal talent memakai tinggi 1050 agar semua kontrol terlihat |
| npm audit --audit-level=low | Nol advisori yang dilaporkan di seluruh tingkat oleh registry saat pemeriksaan. Tidak ada forced upgrade |

## Tinjauan dependensi

Lockfile mencakup 129 entri paket termasuk platform opsional. Semua memiliki metadata lisensi. MIT, ISC, Apache-2.0, 0BSD, BSD-3-Clause dan BlueOak-1.0.0 memerlukan peninjauan ketentuan atribusi masing-masing saat distribusi. Font memakai OFL-1.1, caniuse-lite CC-BY-4.0, lightningcss MPL-2.0, libvips LGPL-3.0-or-later dan beberapa varian Sharp memiliki lisensi gabungan. Pertahankan pemberitahuan dan tinjau kewajiban source atau relinking sebelum distribusi binary atau modifikasi paket. Arsip sumber tidak menyertakan node_modules atau binary hasil build. Pemeriksaan metadata bukan pendapat hukum. Ulangi audit sebelum setiap rilis dan pantau advisori framework.

## Batas kesimpulan

Tes tidak membuktikan eksekusi Lua Redis, TTL atau konsistensi lintas region, ingress dan keamanan TLS nyata, timeout jaringan riil, widget Turnstile asli, kepemilikan akun, proteksi akses deployment, persistensi consent, enkripsi, retensi, log platform atau penghapusan vendor. Daftar periksa produksi masih terbuka. Tidak ada temuan Critical yang diketahui dalam lingkup uji. Mode live tetap dinonaktifkan.

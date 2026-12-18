# Stacklane

Landing page mitra rekrutmen teknologi independen. Menggunakan Next.js App Router, TypeScript, Tailwind CSS, Lucide, React Hook Form dan Zod. Mode default adalah preview tanpa pengiriman. Gunakan data fiktif saja. Tidak ada database, autentikasi kandidat, unggahan berkas, atau direktori kandidat.

## Instalasi

Gunakan Node.js 22 atau 24 dan npm dari folder yang berisi package.json.

```sh
npm ci
npm run dev
```

Buka http://localhost:3000. Konfigurasi lokal opsional memakai salinan .env.example dengan nama .env.local. Jangan sertakan rahasia produksi. Ubah identitas di src/config/site.ts, navigasi di src/config/navigation.ts, serta konten dan formulir di src/data. Foto pendiri asli opsional dapat ditempatkan di public/images dan dihubungkan melalui portrait. SITE_URL hanya menerima origin HTTPS tanpa garis miring penutup. Profil LinkedIn publik memakai path /in/ atau /company/. PRIVACY_EMAIL adalah alamat publik untuk permohonan hak data.

## Build dan verifikasi

Hentikan dev server. Jalankan perintah berikut berurutan.

```sh
npm run build
npm run typecheck
npm run test:security
npm audit
npm start
```

Di terminal lain, saat preview produksi lokal berjalan di port 3000, jalankan perintah berikut. Playwright dapat memakai /usr/bin/chromium, CHROMIUM_PATH, atau Chromium hasil instalasi Playwright.

```sh
npx playwright install chromium
npm run test:preview
npm test
```

Tes memperbarui delapan PNG di [docs/previews](docs/previews). Jest atau database tidak dibutuhkan. Gunakan server lokal khusus pengujian. Jangan arahkan tes ke sistem produksi eksternal.

## Vercel

Hanya setelah mendapat izin publikasi, impor repo pada Vercel dengan preset Next.js dan Node.js 24. Pertahankan build standar dan runtime Node. Aktifkan Deployment Protection untuk preview, batasi akses tim, nonaktifkan analytics dan gunakan SUBMISSION_MODE=preview tanpa kredensial. Cek akses dari sesi tanpa login sebelum membagikan tautan. Jangan gunakan static export karena CSP memerlukan nonce setiap respons halaman.

Pengiriman live dikunci. [Panduan kesiapan produksi](docs/PRODUCTION-READINESS.md) menjelaskan prasyarat, kontrak penerima, dan pengelolaan rahasia. Integrasi Google Forms tidak didukung. Perubahan environment memerlukan build dan deployment ulang.

- [Desain keamanan](docs/SECURITY.md)
- [Privasi](docs/PRIVACY.md)
- [Model ancaman](docs/THREAT-MODEL.md)
- [Checklist](docs/SECURITY-CHECKLIST.md)
- [Hasil verifikasi](docs/SECURITY-TEST-REPORT.md)

## Aset

Simbol SVG orisinal di public/brand. Manrope dan Inter lokal lewat Fontsource memakai SIL OFL. Foto dioptimalkan ke WebP sesuai [lisensi Pexels](https://www.pexels.com/license/). Foto ilustrasi tidak menyatakan identitas pendiri atau klien.

- [Engineering 7988750](https://www.pexels.com/photo/employees-sitting-on-swivel-chairs-while-looking-at-the-monitor-7988750/)
- [Discussion 8101984](https://www.pexels.com/photo/man-and-woman-working-together-8101984/)

# Stacklane

Landing page mitra rekrutmen teknologi independen. Menggunakan Next.js App Router, TypeScript, Tailwind CSS, Lucide, React Hook Form dan Zod. Mode default adalah preview tanpa pengiriman. Gunakan data fiktif saja. Tidak ada database, autentikasi kandidat, unggahan berkas, atau direktori kandidat.

## Instalasi

Gunakan Node.js 24 dan npm dari folder yang berisi package.json.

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

Ikuti [panduan Vercel dari HP](docs/VERCEL.md). Konfigurasi `vercel.json` memilih Next.js, menjalankan `npm ci --include=dev` dan `npm run build:vercel`. Node.js 24.x ditentukan di package.json. Untuk uji lokal, jalankan dua perintah tersebut secara berurutan di salinan bersih. Mode default tetap preview, termasuk pada domain produksi Vercel.

## GitHub Actions CI/CD

Workflow [ci-cd.yml](.github/workflows/ci-cd.yml) berjalan pada pull request dan push ke `main`. Workflow memasang dependency dari lockfile, menjalankan audit npm, typecheck, security test dan build preview. Job deploy berada di belakang variable repository `VERCEL_DEPLOY_ENABLED=true`, sehingga deployment tidak aktif hanya karena secret tersedia.

Untuk mengaktifkan deployment otomatis setelah review, tambahkan repository secrets `VERCEL_TOKEN` dan `VERCEL_ORG_ID`, lalu tambahkan repository variable `VERCEL_DEPLOY_ENABLED` dengan nilai `true`. Gunakan token Vercel dengan scope project minimum. Set environment GitHub bernama `production` dan tambahkan approval reviewer bila diperlukan. Vercel Git Integration tetap dapat dipakai sebagai jalur deployment terpisah.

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

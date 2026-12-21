# Step 02 — Brand Voice & Content Optimization

**MVP 1 · Business Presence**
**Status** — Implementasi dan verifikasi lokal selesai. Menunggu review Product Owner.

Acuan perubahan adalah [audit Step 01](../audit/website-audit.md) terhadap `main` pada `665f203`. Isi awal cabang kerja sama dengan versi tersebut. Dokumen audit asli tetap utuh.

## Hasil untuk Product Owner

Setelah membaca layanan, calon klien langsung melihat bagaimana pengalaman engineering memengaruhi pertanyaan screening. Pada layar 390 × 844, awal bagian Approach berpindah dari sekitar 2.771 px ke 1.588 px dari atas halaman. Profil pendiri berpindah dari sekitar 5.566 px ke 4.838 px. Angka ini mengukur posisi konten di Chromium lokal. Dampak pada konversi belum diukur.

| Temuan | Perubahan yang diterapkan | Bukti penerimaan |
|---|---|---|
| B02 · Pengulangan proses | `#what-you-receive` menjadi daftar tiga manfaat dengan pemisah tipis. Hanya “How we work” yang menampilkan urutan proses. | Satu daftar bernomor aktif, satu kelompok tab, empat langkah per audiens. `#companies` dan `#talents` tetap memilih tab yang sesuai. |
| B03 · Kredibilitas teknis | Approach langsung mengikuti layanan. Contoh developer backend membahas penelusuran masalah produksi, alasan memilih perbaikan dan evaluasi setelahnya. Contoh ditandai dengan “For example” dan “we might ask”. | Delapan kelompok peran tetap tersedia. Teks menjelaskan batas penilaian langsung serta latar belakang utama di backend dan perangkat lunak enterprise. Pengalaman 11 tahun merujuk pada Adi. Daftar industri muncul satu kali di profil. |
| B06 · Suara dan istilah | Layanan dan proses memakai “we” serta sapaan “you”. Bio memakai orang ketiga. Tidak ada kutipan rekaan. Navigasi dan tab memakai label audiens bersama. | Istilah konsisten pada header, tab, bagian layanan, tombol kandidat dan footer. Foto dan nama Mohammad Adi Fadilah, jabatan serta pengungkapan operasi independen dipertahankan. |

## Perbandingan naskah

| Bagian | Sebelum | Sesudah |
|---|---|---|
| Hero | Tech hiring, made personal. | Tech hiring, made personal. |
| Judul layanan | Where I can help | Our services |
| IT Talent Sourcing | I look for people whose experience fits the work, the team and the direction of the role. | We find technology professionals whose experience fits the work your team needs to do. |
| Technical Screening | I discuss past projects, decisions and trade-offs so the conversation goes beyond a list of keywords. | We ask candidates about systems they've built, problems they've solved and the decisions behind their work. |
| Recruitment Partnership | Bring me in when you need focused support for a technology search or an extra technical perspective. | We help recruitment agencies, IT outsourcing providers and hiring teams source and screen candidates. |
| Manfaat bagi perusahaan | A practical way to start | What you can expect |
| Pendekatan | Technical context matters in hiring. | An engineer's perspective on hiring |
| Cakupan | Roles I currently work with | Roles we cover |
| Proses | A straightforward way to start | How we work |
| Tab | For Companies / For Talents | For companies / For talent |
| Profil | An engineer’s view of technology hiring. | Meet the founder |
| FAQ pembuka | What kind of roles do you work with? | How do we get started? |
| CTA kandidat di luar hero | Join the network | Join our network |

“Relevant candidates”, “Technical insight” dan “Personal introductions” menjelaskan apa yang dapat diharapkan perusahaan. FAQ membahas cara memulai, isi screening, izin berbagi profil, pendaftaran gratis dan ketiadaan jaminan kerja. Kandidat menentukan pilihan pemberitahuan peluang mendatang. Persetujuan pemrosesan data dan izin berbagi ke masing-masing pemberi kerja tetap terpisah.

## Tampilan yang diuji

| Viewport | Screenshot | Catatan visual |
|---|---|---|
| 390 × 844 | [Layar awal](../previews/mobile.png) · [Halaman penuh](../previews/mobile-full.png) | Kedua CTA terlihat di layar pertama. Teks Approach mendahului foto. Manfaat dan langkah tersusun vertikal. |
| 768 × 1024 | [Layar awal](../previews/tablet.png) · [Halaman penuh](../previews/tablet-full.png) | Judul Recruitment Partnership membungkus dua baris. Awal deskripsi tiga layanan sejajar. Langkah tersusun dua kolom. |
| 1280 × 800 | [Layar awal](../previews/laptop.png) · [Halaman penuh](../previews/laptop-full.png) | Label navigasi berada pada satu baris. Judul dan daftar manfaat memakai dua kolom. |
| 1440 × 900 | [Layar awal](../previews/desktop.png) · [Halaman penuh](../previews/desktop-full.png) | Foto diskusi berdampingan dengan contoh screening. Empat langkah proses tampil horizontal. |

[Dialog perusahaan](../previews/business-inquiry.png) dan [dialog kandidat](../previews/talent-registration.png) memperlihatkan mode preview. Tes bawaan memakai tinggi 1.050 px saat mengambil gambar dialog kandidat di desktop.

## Berkas yang berubah

| Berkas | Isi perubahan |
|---|---|
| `src/data/content.ts` | Deskripsi layanan, hasil untuk perusahaan, contoh screening, cakupan, proses, biografi dan FAQ. |
| `src/app/page.tsx` | Urutan Approach, daftar deskripsi semantik untuk manfaat, penyederhanaan label dan profil. |
| `src/app/globals.css` | Tata letak, tipografi dan pemisah daftar manfaat. Pembersihan aturan lama yang hanya dipakai konten yang diganti. |
| `src/config/navigation.ts` | Label audiens, layanan dan pendiri. ID tujuan tetap. |
| `src/components/sections/Process.tsx` | Judul dan nama aksesibel tablist, label tab dan tombol kandidat. |
| `src/components/layout/Footer.tsx` | Judul layanan dan label tautan kandidat. |
| `scripts/check.mjs` | Pencocokan label tab baru secara persis dan penambahan pemeriksaan regresi untuk hero, Approach, manfaat dan proses. |
| `docs/previews/` | Delapan screenshot dari rangkaian tes serta dua tangkapan halaman penuh tambahan untuk tablet dan laptop. |
| `docs/implementation/step-02-content-optimization.md` | Keputusan implementasi, perbandingan, pengujian dan tindak lanjut. |

## Verifikasi lokal

Pemeriksaan dijalankan pada salinan terpisah dengan Node 24.22.3 dan TypeScript 7.0.2. Dependensi berasal dari instalasi bersih Step 01 dengan lockfile identik. Isi `src/` dan `scripts/` dibandingkan kembali dengan direktori kerja. Tidak ada penambahan dependensi. Hanya data fiktif yang digunakan.

| Pemeriksaan | Hasil |
|---|---|
| `npm run typecheck` | Lulus. |
| `npm run build:vercel` | Lulus. Termasuk validasi konfigurasi, 50 pemeriksaan permintaan, skenario tambahan dengan penyedia simulasi, kompilasi dan build Next.js. |
| `npm test` | Lulus pada keempat viewport dengan server produksi lokal dalam mode preview. Header, footer, anchor, tab, CTA, validasi formulir, pilihan consent, fokus kembali, privasi dan pemeriksaan overflow lulus. Tidak ada error runtime atau pengiriman data selama tes. |
| `scripts/preview.mjs` | Lulus. Port 3000 sedang terpakai. Alamat uji dialihkan ke `127.0.0.1:3100` di memori tanpa mengubah skrip repositori. Header, nonce CSP, noindex, no-store, isolasi API dan pemeriksaan 23 berkas JS klien lulus. |
| Perbandingan hero | Piksel RGB seluruh area `#home` sampai baris piksel utuh terakhir identik dengan tangkapan Step 01 pada keempat ukuran. Header di luar area tersebut memiliki label baru. |
| Pemeriksaan tambahan di Chromium | Tombol Home, End, panah kiri dan kanan memindahkan fokus dan hash tab dengan benar. Enter dan Spasi membuka serta menutup lima FAQ. Enter pada CTA kedua tab membuka dialog yang benar. Escape menutup dialog. |
| Kualitas berkas | Prettier dan `git diff --check` lulus. Tidak ada skrip lint di `package.json`. |

Pemeriksaan visual lokal tidak mencakup perangkat fisik, Safari, pembaca layar, layanan produksi atau penyedia live. Konfigurasi keamanan, SSR, validasi, API, consent, kebijakan privasi, environment dan CI/CD tetap seperti sebelumnya. Tidak dilakukan deploy, push atau merge.

## Keputusan yang masih terbuka

- **B01, B04 dan B05** — Penyebutan mitra menjelaskan layanan yang ada. Alur kemitraan khusus, wilayah, kapasitas, ketentuan komersial dan ekspektasi balasan belum diputuskan. Label diperbarui untuk B06. Tujuan CTA tetap mengikuti perilaku sebelumnya, termasuk tautan header ke `#connect` dan tautan footer ke tab.
- **A01–A04** — Kanal kontak resmi, persetujuan penerima, tata kelola data dan perlindungan rilis masih memerlukan tinjauan. Pendaftaran nyata tetap terkunci.
- **F01–F05** — Data minimum, petunjuk validasi, pemulihan verifikasi dan kepastian penerimaan belum diubah.
- **T01–T06** — Kontras global, pengindeksan, otomatisasi pengujian, target deploy, skema bidang serta pengelolaan aset dan dependensi tetap tercatat di audit.

**Keputusan yang diminta dari PO** — Tinjau urutan konten, ketepatan contoh screening dan cara Stacklane menjelaskan perannya kepada perusahaan dan kandidat. Pekerjaan berhenti pada Step 02.

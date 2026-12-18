# Menyiapkan Stacklane di Vercel dari HP

Berkas ini menyiapkan rilis tampilan dengan formulir simulasi. Tanpa konfigurasi tambahan, situs meminta pengguna memakai data fiktif, menolak pengiriman, dan meminta mesin pencari untuk tidak mengindeksnya. Pengaturan noindex tidak membatasi akses pengunjung.

## Sebelum impor

Pastikan commit yang berisi `vercel.json` sudah tersedia pada branch yang akan diimpor di GitHub. Repo bernama `MohammadAdi/Stackline` dan merek di situs bernama Stacklane. Hindari memasukkan file .env ke GitHub atau menyalin seluruh .env.example ke dashboard.

1. Setelah publikasi disetujui, buka [Vercel New Project](https://vercel.com/new) di browser HP. Pilih tim dan paket yang sesuai untuk penggunaan komersial.
2. Pilih **Import Git Repository**, beri akses hanya ke repo yang diperlukan dan pilih **Stackline**. Isi nama proyek yang tersedia, misalnya `stacklane`.
3. Pertahankan **Root Directory** di `./`, **Framework Preset** di Next.js dan **Output Directory** pada default. Node.js 24.x, perintah instalasi, dan build sudah diatur dalam repo. Jangan aktifkan static export. Rute server dan CSP memerlukan rendering dinamis.
4. Di **Environment Variables**, gunakan tabel di bawah. Jangan masukkan token atau kunci produksi. Periksa juga variabel bersama dari tim.
5. Tinjau pengaturan akses sebelum memilih **Deploy**. Impor pertama dapat menghasilkan deployment Production yang dapat diakses publik. Untuk akses privat, pastikan kebijakan **Deployment Protection** mencakup domain yang dituju sejak awal. Jika belum bisa dijamin, pertahankan preview pribadi yang tersedia dan tunda deploy.

## Variabel untuk versi tampilan

| Nama | Nilai dan cakupan |
|---|---|
| `SUBMISSION_MODE` | Gunakan `preview` untuk Preview dan Production. Ini juga nilai bawaan. |
| `SITE_URL` | Opsional untuk Production. Gunakan origin HTTPS resmi tanpa garis miring penutup. Bila kosong, prioritasnya domain produksi otomatis Vercel lalu URL deployment. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Opsional. Alamat email bisnis yang boleh dilihat pengunjung. |
| `NEXT_PUBLIC_LINKEDIN_URL` | Opsional. URL profil atau halaman perusahaan LinkedIn dengan HTTPS dan path `/in/` atau `/company/`. |
| `PRIVACY_EMAIL` | Alamat publik untuk permintaan hak data bila sudah tersedia. |

Biarkan variabel sistem Vercel dikelola platform. Jangan isi origin penerima privat, Redis, rahasia Turnstile atau kunci HMAC. Build memeriksa konfigurasi kemudian menjalankan tes keamanan dengan simulasi lokal sebelum Next.js dikompilasi. Runtime tetap memeriksa izin penerima secara independen.

## Setelah rilis yang disetujui

- Periksa **Settings → Deployment Protection** dari sesi tanpa login. Periksa juga pengaturan branch Git karena push berikutnya dapat memicu deployment otomatis.
- Pastikan halaman utama, foto, navigasi HP, `/privacy` serta kedua modal tampil. Gunakan data fiktif. Kedua formulir harus menampilkan **Preview mode** dan **Check Details**.
- Jika memasang domain sendiri, gunakan **Settings → Domains** dan ikuti instruksi DNS untuk domain tersebut. Periksa HTTPS, perbarui `SITE_URL` bila perlu dan buat deployment baru setelah perubahan variabel.
- Untuk rollback, pilih deployment sebelumnya yang sudah diverifikasi pada tab **Deployments**. Jangan promosikan build berisi konfigurasi live.

Lihat [kesiapan produksi](PRODUCTION-READINESS.md) sebelum mengumpulkan data asli. Mengubah `SUBMISSION_MODE` saja tidak dapat mengaktifkan pengiriman.

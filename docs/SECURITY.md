# Kontrol keamanan

## Batas kepercayaan

Browser hanya menerima konten publik, status formulir, dan jika aktif, site key publik Turnstile. Semua keputusan penerimaan berlangsung di server. Tidak ada integrasi browser dengan penyimpanan. src/lib/services/config.ts dan submission.ts memakai server-only. Registrasi Next memuat konfigurasi saat startup Node. Nilai kosong memilih preview. Konfigurasi live yang salah menghentikan startup. Daftar persetujuan sengaja kosong.

## Alur permintaan

1. Halaman dirender dinamis dengan nonce acak 144 bit. CSP produksi melarang eval dan skrip inline tanpa nonce, menolak framing, objek dan base eksternal. Atribut style diizinkan untuk next/image. Development memerlukan pengecualian khusus React. HSTS satu tahun hanya pada build produksi, berlaku di browser melalui HTTPS.
2. POST /api/inquiries/business atau /api/inquiries/talent. Dalam preview, POST ditolak sebelum membaca body. Rute tidak menyediakan pembacaan data. Tidak ada CORS lintas origin. Endpoint stateless menolak cookies dan Authorization, membutuhkan Origin dan Host resmi, Sec-Fetch-Site same-origin, header X-Stacklane-Form 1 dan JSON UTF-8. Jangan tambahkan sesi cookie tanpa token CSRF dan evaluasi ulang.
3. Pembacaan stream maksimum 16 KiB dan 5 detik, tanpa kompresi atau query. Terapkan juga batas edge karena serverless dapat melakukan buffering sebelum handler. Zod strict menolak properti tambahan, tipe salah, nilai di luar batas dan versi consent lama. Website adalah honeypot yang harus kosong.
4. Identitas jaringan hanya berasal dari header yang wajib ditimpa ingress Vercel terverifikasi. Tolak jika tidak valid. Redis REST memakai hitungan jendela tetap atomik INCR dan EXPIRE via EVAL. Batas per formulir adalah 50 per jaringan dan 5 per email dalam 900 detik secara default. Email diperiksa setelah Turnstile memvalidasi token, action dan hostname agar bot tidak mudah menghabiskan kuota orang lain. Respons 429 memberikan Retry-After konservatif. Batas jaringan lebih longgar untuk NAT kantor. Identitas dan sidik duplikat memakai HMAC dan TTL. Anggap hash ini data pseudonim.
5. SET NX EX membatasi permintaan identik dalam jendela yang sama. Status ambigu tetap mempertahankan reservasi. Aplikasi tidak melakukan retry otomatis. Provider harus menjaga idempotensi dan menangani duplikat bisnis lintas jendela.
6. Hanya REST privat bertanda tangan yang disiapkan. Tujuan berasal dari konfigurasi server yang disetujui. Redirect ditolak. Timeout Redis 1,5 detik per panggilan, Turnstile 2,5 detik, penerima 4 detik. Origin CV atau profil tidak pernah dihubungi server. Dilarang menambahkan interpolasi SQL, shell, template HTML, atau eksekusi dinamis atas data formulir. Gunakan parameter SQL dan encoding sesuai konteks pada penerima. Tidak ada sink demikian pada aplikasi ini.
7. Respons data kosong, no-store, ID acak. Kode 204 hanya jika penerima membalas 204. Penolakan memakai 400, 403, 404, 405, 408, 409, 413, 415, 429, 502 atau 503. UI tidak merender error provider.

## Operasional

Log aplikasi live hanya berisi requestId, timestamp, endpoint ternormalisasi, status, durationMs dan event. Jangan merekam body, query, alamat jaringan, header, token, URL profil atau data formulir. Batasi log operasional 30 hari atau lebih singkat. Verifikasi masking, sampling dan penghapusan pada platform dan vendor sebelum aktivasi. Pantau lonjakan agregat 429, kesalahan challenge, 5xx dan keterlambatan. Pada insiden, tutup ingress live, kembalikan mode preview, rotasi rahasia terkait, telusuri berdasarkan ID dan eskalasi ke penanggung jawab privasi.

## Integrasi yang dilarang

Google Forms tidak resmi telah dihapus. Sheets, n8n, unggahan dan webhook generik tidak tersedia. Bila suatu hari ekspor spreadsheet disetujui, gunakan tipe teks mentah dan netralkan setiap sel berisiko formula termasuk awalan kontrol, =, +, -, @ dan nomor telepon internasional. Validasi kini menolak awalan formula di teks bebas. Jangan mengandalkan validasi saja di jalur ekspor. Larang tautan publik dan batasi service account pada resource khusus.

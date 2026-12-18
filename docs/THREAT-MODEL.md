# Model ancaman dan register temuan

Aset utama meliputi profil kandidat, preferensi, CV, bukti persetujuan, kebutuhan perusahaan, kunci penandatangan, ketersediaan formulir dan reputasi. Batas kepercayaan berada di browser, edge, handler Next, Redis, Turnstile dan layanan penyimpanan privat. Pelaku yang dipertimbangkan mencakup bot, situs lintas origin, pengirim tidak sah, operator dengan akses berlebih dan penyedia yang salah konfigurasi.

Skala dampak menggunakan Critical, High, Medium, Low dan Informational. Tingkat di bawah menggambarkan dampak sebelum pengendalian atau jika live diaktifkan prematur. Tidak ada Critical yang teridentifikasi dalam ruang lingkup lokal. Temuan yang belum diverifikasi pada vendor tetap memblokir aktivasi terkait.

| ID dan tingkat | Komponen dan deskripsi | Potensi dampak | Mitigasi yang disarankan | Implementasi | Verifikasi |
|---|---|---|---|---|---|
| H1 High | Integrasi awal menerima tujuan tanpa proses persetujuan dan memakai jalur Google Forms tidak resmi | Data dikirim ke lokasi yang tidak disetujui atau dianggap diterima secara keliru | Hapus jalur itu, batasi origin secara eksplisit, tolak redirect | Dihapus, daftar sidik tujuan kosong dan startup gagal bila live tidak disetujui | Uji konfigurasi lokal dan mock tujuan lulus. Belum ada tujuan resmi |
| H2 High | API awal tidak memeriksa asal, ukuran, kuota atau duplikat | Spam, biaya berlebih dan kiriman ganda | Validasi ketat, batas edge dan server, counter bersama, challenge dan reservasi atomik | Handler tersedia, live terkunci | Mock 413, 429, 409, 403 dan duplikat paralel lulus. Integrasi edge, Redis dan challenge nyata belum diuji |
| H3 High | Postur penyimpanan, akses staf, retensi dan log penerima belum dibuktikan | Pengungkapan atau retensi data melampaui tujuan | Verifikasi IAM, enkripsi, penghapusan, backup, otorisasi dan kontrak | Tidak ada koneksi produksi. Blokir live sampai peninjauan selesai | Belum diuji pada penyedia. Preview menolak POST |
| M1 Medium | Consent lama tunggal dan belum berversi | Pemrosesan opsional tanpa bukti izin | Tiga pilihan, versi server, waktu, izin berbagi independen | UI, server dan payload ditambahkan | Checkbox dan payload mock lulus. Penyimpanan bukti belum diuji |
| M2 Medium | URL CV lama terlalu luas dan teks tidak dibatasi untuk ekspor | Tautan berbahaya atau formula aktif di spreadsheet | HTTPS host tepat, tanpa fetch, sink teks aman, ekspor diblokir | Skema ketat, tidak ada upload atau ekspor | Kasus URL, markup dan formula ditolak lokal. Isi dokumen tidak dinilai |
| M3 Medium | Halaman awal belum memiliki kebijakan framing dan skrip khusus | Clickjacking dan dampak injeksi | CSP nonce, kebijakan kapabilitas, HSTS, nosniff | Diterapkan di Next | HTTP lokal dan Chromium lulus. TLS edge belum diverifikasi |
| L1 Low | Saat penerima timeout, reservasi duplikat tetap aktif | Pengiriman ulang tertunda walau layanan gagal | Rekonsiliasi ID, TTL terbatas, jangan retry otomatis | Diterapkan | Simulasi 502 diikuti 409 lulus. Timeout riil belum diuji |
| I1 Informational | Perenderan gambar butuh style atribut | CSP memperbolehkan atribut style | Batasi pengecualian pada style-src-attr, hindari style dari pengguna | Tidak ada input pengguna sebagai style | Pemeriksaan CSP dan render empat viewport lulus |

Risiko sisa mencakup jaringan NAT besar, rotasi alamat dan email, link privat yang berubah, perubahan vendor, permintaan sebelum handler dan replay setelah TTL. Terapkan batas pada edge, kebijakan penerima dan pemantauan agregat. Jangan membuka jalur produksi hanya karena tes lokal lulus.

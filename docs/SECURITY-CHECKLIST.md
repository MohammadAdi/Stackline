# Checklist keamanan

Tercentang berarti sudah diperiksa dalam lingkup lokal yang disebut. Kotak kosong merupakan pekerjaan atau bukti yang masih dibutuhkan. Lihat SECURITY-TEST-REPORT.md untuk batas pengujian dan THREAT-MODEL.md untuk temuan.

## Aplikasi lokal

- [x] Build, TypeScript dan lockfile npm diperiksa.
- [x] Preview default, API tertutup di server, tanpa integrasi eksternal dan tanpa analytics aplikasi.
- [x] Konfigurasi live tanpa persetujuan gagal tertutup. Modul integrasi server-only.
- [x] Audit npm dan inventaris lisensi lockfile ditinjau.
- [x] File environment asli diabaikan Git. Placeholder tanpa rahasia.
- [x] Skema ketat, panjang, jenis, nilai enum, HTTPS, ukuran body, honeypot, consent, asal dan larangan cookie diuji lokal.
- [x] Mock challenge, limit per email, duplikat paralel, kegagalan upstream dan penandatanganan.
- [x] Header CSP nonce, anti-frame, HSTS, nosniff, referrer, permissions, no-store dan noindex diperiksa pada respons produksi lokal.
- [x] Navigasi dan formulir diperiksa pada empat ukuran Chromium. Pilihan consent tidak dicentang otomatis.
- [x] Tidak ada endpoint daftar kandidat, upload berkas, spreadsheet publik atau koneksi langsung ke penyimpanan.

## Wajib sebelum mengaktifkan live

- [ ] Review hukum UU PDP, tujuan, lokasi pemrosesan, hak, kontrak vendor dan tenggat respons.
- [ ] Konfirmasi alamat privasi aktif, verifikasi pemohon dan prosedur otorisasi per pemberi kerja.
- [ ] Buktikan isolasi rahasia dan Deployment Protection pada lingkungan tujuan.
- [ ] Buktikan konfigurasi HTTPS, HSTS, egress, DNS, header IP terpercaya, WAF, batas waktu dan ukuran body edge.
- [ ] Uji Turnstile asli di lingkungan uji, CSP widget, aksi, domain, token kedaluwarsa dan pemakaian ulang.
- [ ] Uji akses Redis minimal, enkripsi, TTL nyata, penghitung lintas proses, kuota jaringan bersama dan ketahanan saat gangguan.
- [ ] Verifikasi tanda tangan dan anti-replay di penerima, penyimpanan privat terenkripsi, idempotensi, backup, akses, pemusnahan dan pencabutan persetujuan.
- [ ] Buktikan redaksi log pada semua lapisan, retensi maksimal 30 hari dan prosedur insiden.
- [ ] Tinjau ulang advisori dan lisensi, audit rahasia di CI, tutup seluruh temuan Critical dan High terkait mode live.
- [ ] Persetujuan perubahan sidik origin dan rilis produksi oleh pemilik.

Jika salah satu syarat wajib belum dipenuhi, pertahankan SUBMISSION_MODE=preview dan daftar persetujuan kosong.

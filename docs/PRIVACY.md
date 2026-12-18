# Privasi dan penanganan hak

Dokumen ini membantu persiapan peninjauan berdasarkan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi. Tidak menyatakan kepatuhan hukum. Pemberitahuan pengguna ada di /privacy. Operasional live memerlukan persetujuan tertulis atas tujuan, dasar pemrosesan, transfer lintas negara, penyedia, jadwal penghapusan dan prosedur insiden.

## Inventaris minimum

- Preview hanya untuk data fiktif. React Hook Form memegang isian selama dialog terbuka. Tidak ada pengiriman, analytics, localStorage, sessionStorage, profil publik, persistence aplikasi atau challenge eksternal. Infrastruktur hosting tetap dapat melihat metadata koneksi. AutoComplete dimatikan tetapi perilaku browser dan ekstensi di luar kendali situs.
- Perusahaan memberikan kontak dan kebutuhan rekrutmen untuk diskusi perekrutan. Informasi tambahan bersifat opsional.
- Kandidat memberikan nama, kontak, posisi, pengalaman, teknologi, preferensi kerja, ketersediaan dan profil LinkedIn. Gaji bulanan IDR dan URL CV privat bersifat opsional. Jangan meminta dokumen identitas, data kesehatan atau informasi rahasia perusahaan. CV dan hasil penilaian wajib dibatasi aksesnya.
- Pencocokan memerlukan persetujuan pemrosesan. Notifikasi peluang dan pemasaran adalah dua pilihan opsional independen. Semua awalnya kosong. Scope, versi 1.0 dan waktu UTC dibuat server dan diteruskan dalam payload bertanda tangan. Simpan bukti bersama record privat secara atomik. Ubah consentVersion saat teks atau cakupan berubah. Izin pengungkapan kepada pemberi kerja selalu false saat registrasi. Minta dan catat otorisasi tersendiri untuk setiap penerima dan tujuan sebelum berbagi.

## Retensi dan hak

Kebijakan usulan membatasi data rekrutmen dan persetujuan hingga 12 bulan dari kiriman, lebih cepat bila ditarik atau diminta untuk dihapus, kecuali dasar hukum mewajibkan retensi. Log keamanan maksimal 30 hari, penghitung dan duplikat 15 menit secara default. Verifikasi TTL, backup, pemulihan, pemusnahan dan audit penghapusan di seluruh pemroses. Belum ada penyimpanan produksi yang dihubungkan.

PRIVACY_EMAIL merupakan kotak surat publik yang wajib dipantau sebelum live. Untuk akses, koreksi, penghapusan atau penarikan, verifikasi pemohon melalui kontak yang tercatat, minimalkan bukti identitas, hentikan pemrosesan terkait, teruskan ke pemroses, catat penyelesaian terbatas dan beri konfirmasi. Jangan menerima permintaan hanya berdasarkan nama atau menerbitkan record. Tetapkan tenggat dan penanggung jawab sesuai nasihat hukum. Selama preview tanpa alamat resmi, pengguna dapat menghubungi pendiri melalui percakapan asal.

## Berkas

Hanya link HTTPS ke host yang disetujui. Pengguna tidak perlu membuka akses publik. Tidak ada fetch, pratinjau atau upload. Sebelum mendukung upload, wajibkan bucket privat, PDF saja secara default, ukuran maksimal 5 MB, pemeriksaan MIME dan signature, nama acak, karantina dan pemindaian malware, larangan executable, otorisasi setiap akses serta URL bertanda tangan kedaluwarsa.

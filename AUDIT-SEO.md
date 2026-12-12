# Audit pradeploy — 12 Desember 2026

Domain target: https://castellotravel.com. Audit dilakukan pada hasil build lokal, belum pada domain publik.

## Hasil

- 14 halaman: SEO **100**, Accessibility **100**, Best Practices **100**.
- Beranda, Lighthouse mobile simulated throttling: Performance **98**, Accessibility **100**, Best Practices **100**, SEO **100**.
- Gambar: **15.104.256 → 1.713.616 byte**, turun **88,7%**. Banner desktop **5.140.932 → 177.420 byte**; banner mobile **2.737.387 → 198.850 byte**. Gambar asli dipertahankan; poster tour tetap resolusi 1080×1080 dengan WebP quality 90. Kompresi lossy dapat mengubah detail kecil.
- Test fitur sumber dan hasil build lulus. Chrome nyata: filter armada, pergantian bahasa, menu mobile, parameter booking, FAQ tanpa JavaScript, dan pengecekan error JavaScript lulus. Tampilan desktop/mobile diperiksa.

## Perubahan

HTML diprerender saat build sehingga konten, link, dan judul tersedia tanpa JavaScript. Tambahan canonical HTTPS tanpa www, metadata unik, sitemap, robots, Open Graph, schema TravelAgency, 404, link tanpa ekstensi sesuai Cloudflare Pages, cache aset ber-hash, dan preload banner sesuai viewport. Heading dan kontras diperbaiki; rendering ulang pertama dihindari.

## Batas verifikasi

Skor di atas bukan jaminan peringkat Google atau skor setelah deploy; performa dipengaruhi perangkat, jaringan, dan hosting. HTTP/www/domain pages.dev, TLS, DNS, status HTTP dan indeks Google harus diperiksa setelah domain dibeli dan dipasang. Konfigurasi dashboard tersedia di [panduan deploy](DEPLOY-CLOUDFLARE.md). Tidak ada deploy, perubahan DNS, atau pengiriman pesan WhatsApp yang dilakukan.

Rincian tour 3D2N masih memakai daftar biaya bersama dengan hotel 3 malam dan transport 4 hari. Pemilik perlu mengonfirmasi rincian sebelum tayang.

## Bukti dan pengulangan

- [Audit 14 halaman](audit-pages.json)
- [Rincian ukuran gambar](image-report.json)
- Laporan beranda lokal: lighthouse-home.report.html / lighthouse-home.report.json (tidak dimasukkan Git).
- Build: npm run build
- Test: npm test dan npm run test:build
- Preview: npm run preview
- scripts/audit-pages.mjs menggunakan preview port 4174; jalankan PORT=4174 npm run preview sebelum audit.

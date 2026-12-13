# Deploy di Vercel

Konfigurasi aktif: `vercel.json`. Build `npm run build`, output `dist`, framework Other. Node.js 22.19+ atau 24. Vercel menyediakan HTTPS dan CDN; tidak perlu hosting Cloudflare Pages.

URL `.html` dialihkan permanen ke URL tanpa ekstensi, trailing slash dihapus, dan www.castellotravel.com diarahkan ke https://castellotravel.com. Canonical dan sitemap tetap memakai domain utama tersebut.

Hostname `*.vercel.app` diberi `X-Robots-Tag: noindex` supaya URL sementara tidak bersaing dengan domain utama di Google. Website tetap bisa dibuka dan diperiksa. Domain utama baru bisa diindeks setelah dibeli dan dihubungkan.

Setelah domain dibeli, tambahkan `castellotravel.com` dan `www.castellotravel.com` di Project → Settings → Domains. Ikuti nilai DNS yang ditampilkan Vercel, tunggu sertifikat aktif, lalu periksa redirect HTTP/HTTPS, www, URL lama `.html`, query booking, sitemap, dan status 404. Jangan memakai aturan Cloudflare Pages dari panduan sebelumnya untuk hosting ini.

Perintah deploy akun sendiri: `npx vercel@latest deploy --prod`. Jika CLI meminta autentikasi, gunakan `npx vercel@latest login` dan login lewat browser; jangan mengirim token atau kata sandi melalui chat.

## Deployment aktif

- URL produksi: https://castello-website.vercel.app
- Project: castello-website
- Deployment: dpl_Fyjdaqn5Bj49ZeP81Y5s4dQbjbMm
- Status deployment Vercel: READY.
- Deploy dilakukan langsung melalui CLI. Integrasi GitHub belum terhubung karena Vercel tidak berhasil mengakses repository. Untuk auto-deploy, hubungkan repository melalui pengaturan Git proyek dan berikan akses GitHub yang sesuai.
- Domain castellotravel.com sudah dipasang dan diverifikasi; domain utama tanpa redirect, www.castellotravel.com redirect 308 ke castellotravel.com. URL Vercel tetap noindex, domain bisnis boleh diindeks.
- DNS Rumahweb saat pemeriksaan: A @ = 216.198.79.1; CNAME www = a5dfc1bfce0b2b1a.vercel-dns-017.com. Vercel melaporkan misconfigured=false.
- Redirect dashboard yang sebelumnya dari apex ke www telah dihapus untuk menyelaraskan canonical dan redirect aplikasi. Resolver tertentu masih dapat menyimpan hasil DNS lama setelah pemasangan domain baru.

## Revisi tour — 13 Desember 2026

Deployment: dpl_9JzLVkFPQtsVAk4HuB3cB7voZYbm (production castellotravel.com).

Empat poster pengguna dipasang: Batam 2D1N mulai SGD 175/orang, Batam 3D2N mulai SGD 225/orang, Batam 4D3N mulai SGD 255/orang, Bintan 4D3N mulai SGD 255/orang. Durasi Bintan dikonfirmasi pemilik. Tulisan BATAM pada poster Bintan asli tidak diedit; judul dan deskripsi halaman menggunakan Bintan 4D3N.

Rincian biaya lama dalam RM dan asumsi hotel/makan/ferry dihapus dari paket private tour; deskripsi kini mengikuti durasi, destinasi poster dan harga mulai. Kartu, detail, metadata dan WhatsApp memakai data paket yang sama. URL lama /tour-batam-bintan-3d2n (termasuk .html) dialihkan permanen ke /tour-bintan-4d3n. Sitemap sekarang berisi 15 halaman.

Validasi: npm test, npm run build, npm run test:build; Chrome mobile/desktop untuk empat paket (gambar, harga, bahasa, WhatsApp, overflow). Poster sumber tetap tersedia di direktori Pictures milik pengguna; aset deploy dikompres saat build.

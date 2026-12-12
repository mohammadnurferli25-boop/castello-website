# Deploy Castello di Cloudflare Pages

Domain utama: **https://castellotravel.com** (domain yang dikonfirmasi untuk dibeli).

## Build dan upload

- Framework preset: None.
- Build command: `npm run build`.
- Build output directory: `dist`.
- Environment variable opsional: `SITE_URL=https://castellotravel.com`.
- Gunakan Node.js 22.19+ atau 24 dan `npm ci` untuk instalasi lokal.
- Untuk upload manual, jalankan build lalu upload **isi folder dist**, bukan seluruh repository.
- `npm test` memeriksa fitur sumber; `npm run test:build` memeriksa hasil build.
- `npm run preview` membuka hasil build di http://127.0.0.1:4173.

Build menghasilkan HTML berisi konten lengkap, metadata unik, canonical, Open Graph, schema TravelAgency, sitemap, robots, halaman 404, serta gambar WebP dengan nama ber-hash. Gambar asli tetap ada di repository; hanya hasil optimasi yang diupload. CSS/JS/gambar ber-hash diberi cache satu tahun; perubahan konten otomatis mengubah URL aset agar pengunjung tidak terjebak versi lama.

## Domain dan redirect wajib di dashboard

1. Tambahkan `castellotravel.com` dan `www.castellotravel.com` melalui **Workers & Pages → proyek → Custom domains**. Tunggu sertifikat HTTPS aktif. Pastikan DNS host yang menggunakan Redirect Rules diproksikan Cloudflare.
2. Buat **Single Redirect Rule** untuk menyatukan HTTP dan www dalam satu lompatan:

   Expression:
   ```text
   (http.host in {"castellotravel.com" "www.castellotravel.com"} and (not ssl or http.host eq "www.castellotravel.com"))
   ```
   Dynamic target:
   ```text
   concat("https://castellotravel.com", http.request.uri.path)
   ```
   Status **301**, **Preserve query string: enabled**. Letakkan aturan ini sebelum aturan redirect lain yang tumpang tindih. Path seperti `/booking?car=...` harus tetap dipertahankan.
3. Aktifkan **Always Use HTTPS** sebagai perlindungan tambahan. Jangan membuat aturan kebalikan ke www. `_redirects` hasil build juga menyediakan fallback HTTPS-www ke apex.
4. Redirect hostname produksi `NAMA-PROYEK.pages.dev` ke `https://castellotravel.com` menggunakan **Bulk Redirects**: status 301, preserve query string, subpath matching dan preserve path suffix aktif. Jangan mengarahkan seluruh subdomain preview ke produksi. Nama proyek perlu diisi setelah proyek dibuat.
5. Cloudflare Pages otomatis memberi `X-Robots-Tag: noindex` pada preview deployment; periksa header tersebut setelah deploy. Gunakan Cloudflare Access jika preview tidak untuk publik. Jangan mengaktifkan blokir crawler untuk domain produksi.

Cloudflare Pages otomatis mengalihkan `/nama.html` ke `/nama`, dan `/index.html` ke `/`. Internal link, canonical, dan sitemap hasil build menggunakan bentuk tanpa ekstensi ini. Halaman utility lama dengan nama panjang tetap mendukung bookmark hash, diberi `noindex`, dan tidak masuk sitemap.

## CDN dan cache

Cloudflare Pages sudah menyajikan aset dari jaringan CDN/Tiered Cache. Tidak perlu domain CDN tambahan, paket image transformation, atau CDN pihak ketiga untuk website ini. Kompresi WebP dilakukan saat build tanpa biaya pemrosesan per kunjungan. Jangan menambahkan aturan Cache Everything untuk HTML: cache tambahan dapat menyajikan HTML lama setelah deploy. Biarkan Cloudflare Pages mengelola cache HTML dan kompresi respons.

## Verifikasi setelah domain aktif

```sh
curl -I 'http://castellotravel.com/booking?service=1'
curl -I 'http://www.castellotravel.com/booking?service=1'
curl -I 'https://www.castellotravel.com/booking?service=1'
curl -I 'https://castellotravel.com/booking.html?service=1'
curl -I 'https://castellotravel.com/halaman-tidak-ada'
```

Tiga URL pertama harus mengarah ke HTTPS tanpa www sambil mempertahankan path dan query. URL `.html` harus menuju versi tanpa ekstensi; URL yang tidak ada harus berstatus **404**, bukan 200 atau redirect ke beranda.

Tambahkan domain ke Google Search Console melalui verifikasi DNS, kirim `https://castellotravel.com/sitemap.xml`, lalu lakukan URL Inspection dan audit PageSpeed Insights mobile/desktop. Skor Lighthouse SEO 100 adalah kelulusan pemeriksaan teknis, bukan jaminan peringkat, rich results, atau waktu pengindeksan Google.

Bahasa awal tetap Inggris sesuai website sumber; tombol Indonesia tetap berfungsi. Belum dibuat URL bahasa terpisah, sehingga tidak ditambahkan hreflang yang menyesatkan. Jika menargetkan pencarian Indonesia secara khusus, versi `/id/` dengan konten dan canonical tersendiri bisa menjadi pekerjaan lanjutan.

## Konten yang harus dikonfirmasi pemilik

Saat audit, rincian biaya bersama untuk paket tour 3D2N dan 4D3N sama-sama mencantumkan hotel 3 malam dan transport 4 hari. Data ini sudah ada di sumber dan tidak diubah agar harga/layanan tidak dikarang. Pastikan rincian masing-masing paket benar sebelum peluncuran. Pastikan juga semua testimoni dan harga merupakan informasi bisnis yang valid.

## Referensi

- https://developers.cloudflare.com/pages/configuration/serving-pages/
- https://developers.cloudflare.com/pages/how-to/www-redirect/
- https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/
- https://developers.cloudflare.com/rules/url-forwarding/

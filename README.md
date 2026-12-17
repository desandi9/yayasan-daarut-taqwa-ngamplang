# Website Resmi Yayasan Daarut Taqwa Ngamplang

Website profil resmi **Yayasan Daarut Taqwa Ngamplang** (`https://daaruttaqwa.web.id`) yang dibangun menggunakan **React, Vite, TypeScript, dan Tailwind CSS**. Proyek ini bersifat statis (*frontend-only*), ringan, ramah SEO, dan siap dideploy ke **Vercel** tanpa memerlukan database, backend, maupun API key.

## Rute Halaman

- `/` — Halaman utama (Beranda, Tentang, Visi & Misi, Program, Legalitas, Aplikasi, Kontak)
- `/privacy/piindung` — Kebijakan Privasi resmi aplikasi **PIINDUNG**
- `/privacy/gorut` — Kebijakan Privasi resmi aplikasi **GORUT**
- `/delete-account/piindung` — Panduan & penyusun permintaan penghapusan akun **PIINDUNG**
- `/delete-account/gorut` — Panduan & penyusun permintaan penghapusan akun **GORUT**
- `/robots.txt` & `/sitemap.xml` — Indeksasi mesin pencari untuk domain `https://daaruttaqwa.web.id`

## Pengembangan Lokal

Pastikan Node.js (v20 atau terbaru) sudah terpasang.

```bash
# 1. Instal dependensi
npm install

# 2. Jalankan server pengembangan lokal (http://localhost:3000)
npm run dev

# 3. Jalankan pemeriksaan tipe TypeScript
npm run lint

# 4. Jalankan unit test logika rute, SEO, dan validasi formulir
npm test

# 5. Bangun production bundle ke folder dist/
npm run build
```

## Panduan Deployment ke Vercel

Proyek ini sudah dilengkapi berkas `vercel.json` untuk menangani *SPA routing* (sehingga akses langsung ke `/privacy/piindung`, `/privacy/gorut`, `/delete-account/piindung`, dan `/delete-account/gorut` tidak menghasilkan 404), *security headers*, dan *caching* aset statis.

### Opsi 1: Deploy melalui Dashboard Vercel (Disarankan)

1. Unggah (*push*) repositori proyek ini ke GitHub, GitLab, atau Bitbucket.
2. Masuk ke [vercel.com](https://vercel.com) lalu klik **Add New → Project**.
3. Pilih repositori website Yayasan Daarut Taqwa Ngamplang.
4. Pastikan pengaturan build berikut terdeteksi otomatis (sesuai `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**: Tidak perlu menambahkan API key atau secret apa pun.
5. Klik **Deploy** dan tunggu hingga proses build selesai.

### Opsi 2: Deploy melalui Vercel CLI

```bash
npm install -g vercel
vercel --prod
```

### Menghubungkan Domain `daaruttaqwa.web.id`

1. Buka proyek di Dashboard Vercel → **Settings → Domains**.
2. Tambahkan domain `daaruttaqwa.web.id` (dan `www.daaruttaqwa.web.id` dengan redirect ke domain utama).
3. Atur DNS pada penyedia domain sesuai instruksi Vercel:
   - **A Record** `@` → `76.76.21.21`
   - **CNAME Record** `www` → `cname.vercel-dns.com`
4. Setelah propagasi DNS selesai dan SSL otomatis aktif, verifikasi bahwa seluruh rute berikut dapat diakses langsung tanpa 404:
   - `https://daaruttaqwa.web.id/`
   - `https://daaruttaqwa.web.id/privacy/piindung`
   - `https://daaruttaqwa.web.id/privacy/gorut`
   - `https://daaruttaqwa.web.id/delete-account/piindung`
   - `https://daaruttaqwa.web.id/delete-account/gorut`
   - `https://daaruttaqwa.web.id/robots.txt`
   - `https://daaruttaqwa.web.id/sitemap.xml`

## Catatan Sebelum Publikasi Google Play Store

Bagian teknis pada halaman Kebijakan Privasi dan Permintaan Penghapusan Akun (`src/data/foundationData.ts`) menandai informasi yang perlu dikonfirmasi langsung oleh tim pengembang **PIINDUNG** dan **GORUT** (jenis data aktual yang dikumpulkan, layanan/SDK pihak ketiga jika ada, retensi data, serta dukungan pendaftaran akun) agar selaras 100% dengan formulir **Data Safety** di Google Play Console.

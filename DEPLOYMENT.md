# Deploy ke Vercel dengan MySQL di Railway

Panduan ini menggunakan Vercel untuk menjalankan aplikasi Next.js dan Railway
sebagai layanan database MySQL. Jangan masukkan kredensial database atau secret
ke source code, commit, log build, maupun dokumentasi.

## 1. Siapkan MySQL di Railway

1. Buat project di [Railway](https://railway.com/) dan tambahkan layanan MySQL.
2. Tunggu sampai layanan database berstatus aktif.
3. Buka pengaturan/halaman koneksi MySQL dan siapkan koneksi **public TCP proxy**
   agar Vercel dapat mengakses database. Alamat private Railway hanya dapat
   digunakan dari layanan yang berada di jaringan private Railway.
4. Catat host, port, nama database, username, dan password dari detail koneksi.
   Jangan menaruh nilainya di repository.

Nilai `DATABASE_URL` aplikasi harus menggunakan format:

```text
mysql://USERNAME:PASSWORD@HOST:PORT/NAMA_DATABASE
```

Gunakan host dan port public TCP proxy dari Railway, bukan host internal. Jika
username atau password mengandung karakter khusus seperti `@`, `:`, `/`, `?`,
atau `#`, lakukan URL-encoding pada bagian username/password terlebih dahulu.

## 2. Buat skema database

Pastikan direktori kerja berisi source aplikasi dan dependency sudah terpasang
dengan `npm ci`. Dari PowerShell, set URL Railway hanya untuk terminal tersebut,
lalu buat skema:

```powershell
$env:DATABASE_URL = "mysql://USERNAME:PASSWORD@HOST:PORT/NAMA_DATABASE"
npx prisma db push
```

Ganti placeholder dengan detail koneksi Railway. Perintah ini membuat atau
menyesuaikan tabel berdasarkan `prisma/schema.prisma`. Periksa bahwa database
yang dituju benar sebelum menjalankannya; jangan gunakan `db push` tanpa backup
pada database production yang sudah berisi data penting.

Repository ini belum memiliki file migration Prisma. Untuk deployment awal,
`db push` dapat dipakai untuk membuat skema. Sebelum mengembangkan skema dan
merilis perubahan database secara rutin, siapkan alur migration yang sesuai.

## 3. Deploy aplikasi ke Vercel

1. Push repository ke GitHub.
2. Di [Vercel](https://vercel.com/), pilih **Add New Project**, lalu import
   repository tersebut.
3. Pastikan **Framework Preset** terdeteksi sebagai Next.js dan **Root
   Directory** menunjuk ke folder proyek yang berisi `package.json`.
4. Pilih Node.js 22.x atau versi yang didukung oleh proyek.
5. Atur **Build Command** menjadi:

   ```text
   npx prisma generate && npm run build
   ```

   Perintah ini memastikan Prisma Client dibuat sebelum Next.js dibuild.
6. Di **Project Settings → Environment Variables**, tambahkan:

   | Nama | Nilai |
   | --- | --- |
   | `DATABASE_URL` | URL koneksi public MySQL Railway |
   | `AUTH_SECRET` | Secret acak yang kuat dan hanya diketahui aplikasi |

   Atur setidaknya untuk **Production**. Untuk Preview, gunakan database
   terpisah bila memungkinkan, lalu isi kedua variable untuk environment
   Preview tersebut juga.
7. Deploy project. Deployment Production akan mengikuti production branch
   repository (biasanya `main`); pull request/branch lain dapat menghasilkan
   Preview Deployment.

Untuk membuat secret secara lokal, jalankan:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Salin hasilnya langsung ke Environment Variables Vercel sebagai `AUTH_SECRET`.
Jangan commit hasil tersebut atau memasukkannya ke file dokumentasi.

## 4. Deploy berikutnya

Setelah push ke branch Production, Vercel akan menjalankan build dan
deployment. Jika perubahan hanya pada model Prisma:

1. Backup database terlebih dahulu jika sudah berisi data penting.
2. Jalankan `npx prisma db push` terhadap database yang benar-benar dituju.
3. Deploy ulang aplikasi melalui Vercel.

Jangan mengandalkan perintah build untuk mengubah skema production secara
otomatis. Perubahan skema perlu dilakukan dengan sengaja dan diperiksa sebelum
aplikasi baru dirilis.

## 5. Verifikasi deployment

- Buka domain Vercel dan pastikan halaman aplikasi tampil.
- Uji login dan satu operasi yang membaca serta menulis data.
- Jika koneksi database gagal, periksa `DATABASE_URL`, status layanan Railway,
  host/port public TCP proxy, dan apakah password sudah di-URL-encode.
- Jika autentikasi gagal setelah deployment, pastikan `AUTH_SECRET` telah diatur
  pada environment Vercel yang sedang diuji. Mengubah secret akan membuat token
  sesi lama tidak berlaku.

## Catatan data awal dan keamanan

- Jangan commit `.env`; gunakan Environment Variables di Vercel untuk production.
- `npm run db:seed` mengisi data contoh dan akun dengan kredensial bawaan yang
  ditentukan di source code. Jangan jalankan seed tersebut pada database
  production. Jika perlu data awal production, tinjau dan ubah seed untuk
  kebutuhan production terlebih dahulu, atau buat akun awal melalui proses
  administrasi yang aman.
- Database production sebaiknya hanya menerima koneksi yang diperlukan. Simpan
  backup terpisah dan jangan membagikan URL database melalui chat atau log.

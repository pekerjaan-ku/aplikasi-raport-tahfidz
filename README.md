# Raport Tahfidz MI

Aplikasi raport tahfidz berbasis Next.js, Prisma, dan MySQL/MariaDB.

## Menjalankan secara lokal

1. Install dependency:

   ```bash
   npm ci
   ```

2. Atur `DATABASE_URL` dan `AUTH_SECRET` di file `.env` lokal. Jangan commit file tersebut.
3. Siapkan skema database:

   ```bash
   npx prisma db push
   ```

4. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

Buka `http://localhost:3000`.

## Deployment

Panduan deployment ke Vercel dengan database MySQL di Railway tersedia di [DEPLOYMENT.md](./DEPLOYMENT.md).

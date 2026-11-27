# Skyline Hotel — React + Vite (localStorage)

Aplikasi ini **tidak memakai REST API / backend**. Database-nya adalah `localStorage` browser,
data awalnya (seeder) dari `src/data/data.json`.

## Menjalankan

```bash
npm install
cp .env.example .env
npm run dev        # http://localhost:5173
```

Akun dari seeder: `admin@gmail.com` / `password` (admin) dan `user@gmail.com` / `password` (user).

Untuk mengembalikan data ke kondisi awal: hapus key `hotel_*` di DevTools → Application → Local Storage, lalu refresh.

## Alur data (mudah dijelaskan)

```
Halaman (pages/)  ->  services/index.js  ->  lib/db.js  ->  localStorage
                       (logika + validasi)    (baca/tulis)
```

| File                     | Fungsi                                                                          |
| ------------------------ | ------------------------------------------------------------------------------- |
| `src/data/data.json`     | Seeder: users, rooms, bookings                                                  |
| `src/lib/db.js`          | `seedDatabase()`, `getTable()`, `saveTable()`, `nextId()`, session login        |
| `src/services/index.js`  | Semua logika "backend": auth, rooms, users, bookings, dashboard                 |
| `src/hooks/useFetch.js`  | Ambil data saat halaman dibuka (memanggil fungsi service)                       |
| `src/hooks/useForm.js`   | State form + `submit(fungsiService, opsi)`                                      |
| `src/lib/errors.js`      | Merapikan error dari service (`{ status, message, errors }`)                    |

Key localStorage: `hotel_users`, `hotel_rooms`, `hotel_bookings`, `hotel_session` (id user yang login).

## Aturan bisnis di `services/index.js`

- Login: cocokkan email + password di tabel users, simpan id-nya sebagai session.
- Booking baru: ambil 1 kamar `Available` sesuai tipe → status booking `pending`, kamar jadi `Booked`,
  total = harga per malam × jumlah malam.
- Admin konfirmasi → `confirm`. Batalkan / hapus booking → kamar kembali `Available`.
- Dashboard: jumlah booking `pending`, total pendapatan booking `confirm`, sisa kamar `Available` per tipe.

## Catatan

- Password disimpan apa adanya (plain text) karena ini hanya simulasi di browser. Jangan dipakai untuk data sungguhan.
- Guard admin hanya di frontend (`routes/guards.jsx`); tanpa server, tidak ada keamanan sungguhan.
- Lupa password: tidak ada email sungguhan, jadi hanya mengecek email terdaftar.

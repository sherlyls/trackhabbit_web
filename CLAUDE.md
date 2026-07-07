# Habit & Goal Tracker — Claude Context (PRIVATE, tidak di-push)

## Siapa aku
Sherly — Frontend Developer, 5 tahun experience, stack utama React/Next.js/TypeScript.
Lagi job searching sambil bangun portfolio project ini.
Cara belajar: understanding-first, minta reasoning di balik keputusan, suka analogi.

---

## Overview Project
Aplikasi pencatat kebiasaan harian dengan dashboard streak & visualisasi.
Tujuan: buktikan kemampuan full-stack (auth, relasi data, CRUD, agregasi) untuk portfolio & interview.

---

## Stack

| Layer      | Tech                                      |
|------------|-------------------------------------------|
| Frontend   | Next.js + Tailwind v4 + TypeScript        |
| Backend    | Express + TypeScript                      |
| Database   | PostgreSQL via Neon (hosted)              |
| ORM        | Prisma 7                                  |
| Validasi   | Zod                                       |
| Grafik     | Recharts                                  |

---

## Struktur Repo
Dua repo terpisah di `D:\Life Project\A.Programming\Portfolio\`:
- `habbit-tracker-app/` → backend Express
- `habbit-tracker-web/` → frontend Next.js

---

## Catatan Teknis Prisma 7 (PENTING)
Beda dari tutorial lama / Prisma 6:
- Connection URL ada di `prisma.config.ts`, BUKAN di `schema.prisma`
- Pakai adapter `@prisma/adapter-pg`
- Client di-generate ke `src/generated/prisma`
- tsconfig pakai `moduleResolution: NodeNext`

---

## Data Model

### users
id, email, passwordHash, displayName, role (USER/ADMIN), timezone, createdAt

### habits
id, userId, name, description, color, isArchived, createdAt, updatedAt

### habit_logs
id, habitId, date (DATE), status (DONE/SKIPPED), note, createdAt
- Unique constraint: (habitId, date)
- Index: (habitId, date DESC)

---

## Keputusan Desain (Bahan Cerita Interview)

- **Absence = missed** — log hanya dibuat kalau ada aksi (DONE/SKIPPED), tidak ada log = tidak dikerjakan
- **Tanggal dari client** — format YYYY-MM-DD, timezone ditentukan user, server validasi tidak boleh masa depan
- **Soft delete** via `isArchived`
- **Ownership check** di setiap endpoint (WHERE userId = currentUser) → cegah IDOR
- **Streak** dihitung via SQL gaps-and-islands
- **Auth dibangun sendiri** (JWT + bcrypt) — sengaja tidak pakai Neon Auth / Clerk, biar bisa diceritakan di interview

---

## Progress Saat Ini

### ✅ Selesai
- Neon PostgreSQL + 3 tabel termigrasi (`prisma migrate dev` sukses)
- Express berjalan di `localhost:4000`, endpoint `/api/health` aktif
- `src/lib/prisma.ts` (adapter Prisma 7) siap
- Backend ter-push ke GitHub, `.env` tidak ikut ter-push

### 🔄 Sedang / Berikutnya
- [ ] Frontend Next.js setup (`habbit-tracker-web`) — App Router, Tailwind v4, src/ dir
- [ ] Slice 1: Auth — register/login/JWT (backend dulu → test Postman → frontend)
- [ ] Slice 2: CRUD Habit
- [ ] Slice 3: Check-in / Logs
- [ ] Slice 4: Stats & visualisasi (streak, grafik Recharts)
- [ ] Slice 5: Polish & deploy

---

## Alur Kerja
Vertical slice per fitur.
Urutan tiap slice: **database → backend → test Postman → frontend**
Setelah tiap slice selesai, app selalu dalam kondisi bisa didemokan.

---

## Cara Kerja Denganku
- Jelaskan reasoning di balik setiap keputusan teknis, bukan cuma solusinya
- Kalau aku salah asumsi, koreksi langsung
- Gunakan analogi kalau konsepnya baru
- Tantang keputusanku kalau ada yang lebih baik

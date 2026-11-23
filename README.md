# ENERGIZE — E-Modul Pembelajaran IPA

E-modul pembelajaran IPA interaktif bertopik **energi** untuk siswa kelas VIII SMP. Siswa mengerjakan pretest, unit pembelajaran, dan posttest. Guru memantau progres serta menilai jawaban esai siswa.

Proyek ini dibuat dan disinkronkan dengan [Lovable](https://lovable.dev).

## Fitur

**Siswa**
- Login dan profil (termasuk unggah avatar)
- Pretest dan posttest (`/assessment`)
- Unit pembelajaran bertahap dengan aktivitas interaktif: mencocokkan, mengurutkan, mengklasifikasi, kuis, dan skala Likert (`/learning`)
- Materi bacaan dan artikel tentang kendaraan listrik, baterai, dan hilirisasi energi (`/materi`)
- Progres tersimpan otomatis, plus lencana pencapaian

**Guru**
- Dasbor daftar siswa beserta progresnya (`/teacher`)
- Detail jawaban per siswa dan penilaian esai (`/teacher/$studentId`)
- Pengelolaan materi pembelajaran (`/teacher/materials`)

## Teknologi

- [TanStack Start](https://tanstack.com/start) + React 19 + TypeScript
- Vite 8
- Tailwind CSS 4 + komponen shadcn/ui (Radix UI)
- [Supabase](https://supabase.com) untuk autentikasi, database, dan penyimpanan
- TanStack Query, React Hook Form, Zod, Recharts

## Struktur Proyek

```
src/
├── routes/          # Halaman (file-based routing TanStack Router)
├── components/
│   ├── energize/    # Komponen khusus aplikasi (aktivitas, dasbor, grafik)
│   └── ui/          # Komponen UI dasar (shadcn/ui)
├── data/            # Konten: soal pretest/posttest, aktivitas, artikel
├── hooks/           # use-auth, use-progress, dll.
├── integrations/
│   └── supabase/    # Klien Supabase (browser & server) dan tipe database
└── lib/             # Utilitas dan aturan akses
supabase/
└── migrations/      # Skema database (profiles, user_roles, user_progress,
                     # essay_grades, teacher_materials)
```

## Menjalankan Secara Lokal

Prasyarat: [Node.js](https://nodejs.org) 20+ (atau [Bun](https://bun.sh)).

```sh
git clone <url-repository-ini>
cd energize-source
npm install          # atau: bun install
cp .env.example .env # lalu isi nilai Supabase
npm run dev
```

Aplikasi berjalan di alamat yang ditampilkan Vite (biasanya http://localhost:3000 atau http://localhost:5173).

### Variabel Lingkungan

Lihat [.env.example](.env.example). Nilainya ada di dasbor Supabase: **Project Settings → API**.

| Variabel | Keterangan |
| --- | --- |
| `VITE_SUPABASE_URL` / `SUPABASE_URL` | URL proyek Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` / `SUPABASE_PUBLISHABLE_KEY` | Kunci publik (anon/publishable) |
| `SUPABASE_SERVICE_ROLE_KEY` | Kunci service role, **khusus server**, jangan pernah di-commit |

### Database

Skema database ada di `supabase/migrations/`. Untuk proyek Supabase baru, terapkan dengan [Supabase CLI](https://supabase.com/docs/guides/cli):

```sh
supabase link --project-ref <project-ref>
supabase db push
```

## Skrip

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi |
| `npm run preview` | Pratinjau hasil build |
| `npm run lint` | Pemeriksaan ESLint |
| `npm run format` | Format kode dengan Prettier |

## Sinkronisasi dengan Lovable

Commit yang di-push ke branch utama akan tersinkron kembali ke editor Lovable. Hindari `git push --force` atau mengubah riwayat commit yang sudah di-push, karena riwayat proyek di Lovable bisa hilang.

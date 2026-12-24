# UFA CPNS Learning Portal

Personal learning workspace for CPNS preparation, hosted on GitHub Pages.

**Portal:** https://goozzziiii.github.io/portal-cat-cpns/

## Panduan upload konten

Upload file ke root repository menggunakan format berikut. Dashboard mendeteksi kategori berdasarkan nama file.

| Kategori | Contoh nama file |
|---|---|
| Materi | materi-silogisme.pdf |
| Bank Soal | soal-silogisme.pdf |
| Bank Soal beberapa paket | soal-silogisme-01.pdf |
| Pretest | pretest-04-silogisme.html |
| Posttest | posttest-04-silogisme.html |
| Evaluasi | evaluasi-04-silogisme.html |
| Tryout | tryout-03.html |

Nomor pada contoh hanya ilustrasi; cek nomor terakhir sebelum upload. Materi dan Bank Soal tidak membutuhkan nomor urut kategori. Pretest dan Posttest satu topik memakai nomor yang sama. Evaluasi dan Tryout memiliki urutan masing-masing. Gunakan huruf kecil dan tanda hubung. Jangan rename file lama sembarangan karena URL langsung dan referensi tugas dapat berubah.

## Tugas & Agenda

Buka [Assignment Editor](https://goozzziiii.github.io/portal-cat-cpns/preview/admin/assignment-editor.html). Isi tugas, ekspor JSON, lalu upload untuk menggantikan `preview/data/assignments.json` melalui GitHub. Editor tidak otomatis menulis ke repository. Gunakan ID unik dan path file yang benar. Status tugas disimpan di browser siswa.

## Posttest

Kunci mengikuti format `sudahbelajar{nomor}`, misalnya `sudahbelajar4` untuk nomor 04. Mekanisme ini hanya pembatas pembelajaran di sisi browser, bukan autentikasi aman.

## Menggunakan AI

Instruksi lengkap ada di [AGENTS.md](AGENTS.md). Contoh prompt:

> Buat 30 soal silogisme dalam HTML interaktif untuk Posttest portal CPNS UFA. Ikuti AGENTS.md dan cek nomor paket yang tersedia.

Untuk ChatGPT yang tidak dapat mengakses repository, lampirkan atau salin AGENTS.md.

## Struktur teknis

- `index.html`: dashboard produksi.
- `assets/js/student-hub.js`: katalog dan navigasi.
- `preview/`: aset dan fitur pendukung yang sebagian masih digunakan produksi; jangan hapus.
- `legacy-index.html`: cadangan dashboard lama; tautannya mungkin tidak lagi sesuai setelah rename konten.

Setelah upload, tunggu deployment GitHub Pages dan refresh portal. Uji link file baru sebelum dibagikan ke siswa. Tidak ada backend atau autentikasi server; jangan upload data pribadi atau rahasia ke repository publik.

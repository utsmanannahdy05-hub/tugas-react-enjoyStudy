# DESIGN — [Nama aplikasi]

## Masalah dan pengguna
- Masalah yang ingin saya selesaikan:
- Pengguna utama:
- Aksi utama pengguna:

## Fitur
- Fitur wajib yang akan saya buat:
- Fitur unik pilihan saya:
- Tambahan jika semua fitur wajib sudah lolos uji:

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| / | [ringkasan dan grafik] | [...] |
| /explore | [daftar, pencarian, filter] | [...] |
| /explore/:id | [detail] | [...] |
| /manage | [pengelolaan] | [...] |
| /about | [informasi] | [...] |
| * | [halaman tidak ditemukan] | [...] |

Alur utama: [mis. buka daftar → tambah buku → buka detail → edit → refresh].

## Sketsa tampilan
- Desktop: [posisi navigasi, kartu, daftar, form].
- Mobile: [urutan blok, susunan form dan tombol].
- Gaya: [warna utama, tipografi, referensi bila ada].
- Kondisi UI: [daftar kosong, input invalid, API loading/error].

## Model data
- Nama entitas utama:
- Field dan tipe data:
- Contoh satu item:
- Sumber data awal:
- Key localStorage:
- API baca-saja dan lokasi tampilannya:

## Komponen dan aliran data
| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| [ItemForm] | [menerima input dan memvalidasi] | [item awal, onSave] |
| [...] | [...] | [...] |

- Pemilik state daftar:
- Setelah form disimpan:
- Hook yang dipakai:
- Angka ringkasan dan grafik dihitung dari:

## Kriteria selesai
- [ ] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [ ] Perubahan tetap ada setelah refresh.
- [ ] Search, filter, detail, statistik, dan fitur unik berfungsi.
- [ ] Loading/error API, input invalid, dan rute tidak valid bisa didemokan.
- [ ] Tampilan ponsel dan desktop sudah diuji.
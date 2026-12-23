---
name: spek-fitur
description: Ubah ide atau docs/design.md jadi spesifikasi fitur yang siap dibangun dan diuji - user story, acceptance criteria (Diketahui/Ketika/Maka), aturan bisnis, kontrak API, sequence diagram, hak akses, kasus tepi, dan pertanyaan terbuka. Mode - tulis, audit, pecah. Pakai saat user minta spek, spesifikasi, PRD, FSD, BRD, user story, acceptance criteria, kontrak API, sequence diagram, analisis kebutuhan, tugas System Analyst, "pecah jadi tiket/task", atau mau membangun fitur yang aturannya belum jelas, juga saat user cuma memberi satu kalimat ide fitur yang cukup besar.
argument-hint: "[tulis|audit|pecah] [fitur/file spek]"
---

# Spek Fitur

Spek yang bagus membuat developer, tester, dan pemilik produk membayangkan hal yang **sama**. Ukurannya bukan tebalnya, tapi berapa banyak keputusan
yang tidak perlu ditebak saat ngoding.

Skill ini ada di antara **product-design** (kenapa dan strukturnya) dan pembangunan. Hasilnya `docs/spek/NNN-nama-fitur.md`; ID di dalamnya dipakai
**uji-alur** untuk menamai test.

## Langkah 0: Kumpulkan yang sudah ada
1. `docs/design.md` dan `docs/keputusan/`: pengguna, tugas utama, keputusan yang tidak boleh dibalik.
2. Kode: model data, endpoint, dan aturan yang **sudah** berjalan. Spek yang bertentangan dengan kode harus menyebutnya terang-terangan.
3. Pisahkan tiga hal: **fakta** (ada sumbernya), **keputusan** (dari user), **asumsi** (dari kamu). Asumsi ditandai, tidak disamarkan jadi fakta.

## Aturan tetap
1. **Setiap kriteria bisa dijawab lulus atau tidak.** "Cepat" → "hasil pertama tampil ≤ 1 detik untuk 10.000 baris". Angkanya dari user atau data; belum
   ada → masuk pertanyaan terbuka.
2. **Tulis perilaku, bukan solusi.** "Pengguna tahu datanya tersimpan", bukan "tampilkan toast hijau", kecuali tampilannya memang sudah diputuskan.
3. **Jalur gagal ditulis selengkap jalur sukses.** Sebagian besar bug ada di sana. Pakai [kasus-tepi.md](reference/kasus-tepi.md).
4. **Yang tidak dikerjakan ditulis juga.** Bagian "Di luar cakupan" mencegah salah paham paling mahal.
5. **ID tetap.** `US-1`, `AC-1`, `AB-1` tidak dinomori ulang setelah dipakai; yang batal ditandai batal.
6. **Tanya yang mengubah hasil saja**, maksimal 4 per putaran, dengan usulan jawaban. Sisanya jadi asumsi yang ditandai.
7. **Secukupnya.** Perubahan kecil cukup satu cerita dan tiga kriteria. Bagian yang tidak relevan dihapus, bukan diisi "N/A".
8. **Data contoh selalu fiktif.** Jangan menyalin data nasabah, nama sistem internal, atau alamat server ke spek yang disimpan di luar kantor.
9. Diagram dibuat kalau ada tiga pihak atau lebih, atau ada urutan yang bisa salah. Pakai Mermaid supaya bisa di-diff.

## Mode

### tulis: dari ide ke spek
1. Langkah 0, lalu rangkum pemahaman dalam tiga kalimat: siapa, masalahnya apa, tanda berhasilnya apa.
2. Ajukan pertanyaan yang benar-benar memblokir. User sudah bilang "gas" → pakai asumsi, tandai, lanjut.
3. Isi [templat.md](reference/templat.md). Urutannya: cerita → aturan bisnis → kriteria → data & API → alur → hak akses → kasus tepi.
4. Ada API → [kontrak-api.md](reference/kontrak-api.md).
5. `node scripts/cek-spek.mjs <file>`, bereskan temuannya.
6. Tampilkan ringkasan: jumlah cerita dan kriteria, asumsi terpenting, pertanyaan yang tersisa. Status baru jadi **disetujui** setelah user bilang setuju.

### audit: periksa spek yang ada
1. Jalankan script, lalu baca sebagai tiga orang: **developer** (apa yang harus kutebak?), **tester** (bagaimana aku tahu ini lulus?),
   **pengguna nakal** (bagaimana kalau kuklik dua kali, kubuka dari dua tab, kuganti ID di URL?).
2. Temuan: **P1** dua orang bisa membangun hal berbeda · **P2** kasus yang belum dijawab · **P3** kerapian. Tiap temuan membawa usulan kalimat pengganti.
3. Bandingkan dengan kode kalau fiturnya sudah ada: sebut yang berbeda, dan tanyakan mana yang benar.

### pecah: spek → tugas
1. Potong **vertikal**: tiap tugas menghasilkan sesuatu yang bisa dicoba dari layar sampai data, bukan "buat semua tabel" lalu "buat semua API".
2. Tiap tugas: judul berupa hasil, AC yang ditutup, yang harus selesai dulu, dan cara membuktikannya.
3. Tugas pertama adalah irisan tertipis yang membuktikan bagian paling berisiko.
4. Setiap AC harus tertutup minimal satu tugas. Jangan mengarang estimasi hari; urutkan dan beri ukuran kecil/sedang/besar kalau diminta.

## Alat
`node scripts/cek-spek.mjs <file|folder> [--json]` (Node ≥ 18, tanpa dependensi): bagian wajib, ID ganda, cerita tanpa kriteria, kriteria yang tidak lengkap
atau memakai kata kabur, tidak ada jalur gagal, endpoint tanpa daftar error, dan status "disetujui" padahal masih ada pertanyaan yang memblokir.
`node scripts/selftest.mjs` wajib lulus setelah script diubah. Script memeriksa bentuk; isi yang salah tetap harus dibaca.

## Dasar keputusan
[dasar.md](reference/dasar.md) mencatat sumber tiap aturan, kekuatan buktinya (**A** standar · **B** riset · **C** panduan ahli · **D** pendapat), dan batasnya.
- Mengusulkan sesuatu yang mengubah hasil → sebut dasarnya dan tingkatnya. Tingkat D ditawarkan sebagai pilihan, tidak disebut aturan.
- Keputusan baru yang belum ada di sana → cari sumbernya dulu, termasuk yang membantah. Tidak ketemu → bilang terus terang bahwa itu pendapat.
- Jangan pernah mengarang sumber, angka, atau kutipan.

## Referensi
| File | Baca saat |
|---|---|
| [templat.md](reference/templat.md) | menulis spek (berisi templat dan contoh terisi) |
| [kontrak-api.md](reference/kontrak-api.md) | ada endpoint atau peristiwa antarsistem |
| [kasus-tepi.md](reference/kasus-tepi.md) | selalu, sebelum menyatakan selesai |

## Selesai berarti
Script bersih, tiap cerita punya jalur gagal, asumsi terlihat jelas, dan pertanyaan yang memblokir sudah dijawab atau punya penanggung jawab.

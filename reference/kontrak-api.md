# Kontrak API di dalam spek

Tujuannya frontend dan backend bisa bekerja bersamaan. Kalau repo sudah punya OpenAPI, ubah file itu dan tautkan; jangan menulis kontrak dua kali.

## Per endpoint
```markdown
### POST /pengajuan/{id}/tarik
Dipakai: US-1 · Akses: pengaju pemilik · Aman diulang: ya

Permintaan
| Field | Tipe | Wajib | Batas |
|---|---|---|---|
| versi | integer | ya | versi yang dilihat pengguna |

Berhasil: 200
{ "id": "PGJ-0001", "status": "DITARIK", "versi": 4 }

Error
| HTTP | Kode | Kapan | Yang dilakukan UI |
|---|---|---|---|
| 404 | TIDAK_ADA | bukan miliknya atau tidak ada | kembali ke daftar |
| 409 | STATUS_BERUBAH | sudah diputuskan orang lain | tampilkan status terbaru |
| 422 | ISIAN_SALAH | field tidak sah | tandai field-nya |
```

## Aturan
- **UI membaca `kode`, bukan kalimat pesannya.** Kalimat boleh berubah kapan saja. Bentuk error sama di semua endpoint; standar yang bisa dipakai: Problem
  Details (RFC 9457).
- **Waktu** ISO 8601 dengan zona (`2026-01-31T09:00:00+07:00`). **Uang** bilangan bulat dalam satuan terkecil atau string desimal, plus mata uang; jangan
  float. **ID** berupa string, karena angka besar terpotong di JavaScript.
- **`null`, kosong, dan tidak dikirim** punya arti berbeda. Tulis artinya, terutama untuk PATCH.
- **Daftar**: cara halaman (cursor atau nomor), urutan bawaan, ukuran maksimum, dan arti filter kosong.
- **Aksi yang mengirim uang, pesan, atau membuat data** butuh kunci idempotensi supaya percobaan ulang tidak membuat dua.
- **Ubahan bersamaan**: kirim `versi` atau `ETag`; server menolak dengan 409/412 kalau sudah berubah.
- **Hak akses diperiksa di server untuk tiap objek.** Menyembunyikan tombol bukan pengamanan.
- **Perubahan yang aman**: menambah field opsional. **Yang memutus**: menghapus atau mengganti nama field, mengubah arti, menambah nilai enum yang belum
  ditangani klien. Yang memutus dirilis dua tahap.
- Data pribadi tidak ditaruh di URL, karena URL masuk ke log.

## Menunggu lama
Pilih dan tulis alasannya: **polling** (paling sederhana; sebut jeda dan kapan berhenti), **SSE** (satu arah; `EventSource` bawaan browser tidak bisa mengirim
header Authorization), **WebSocket** (dua arah, paling mahal dirawat). Apa pun pilihannya, tulis yang dilihat pengguna saat koneksi putus.

## Sumber
- https://www.rfc-editor.org/rfc/rfc9457
- https://html.spec.whatwg.org/multipage/server-sent-events.html
- https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/

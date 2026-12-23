# 001. Tarik pengajuan

Status: draf · Tanggal: 2026-01-05

## Tujuan
Pengaju yang salah mengisi data harus menunggu ditolak dulu sebelum bisa memperbaiki.
Berhasil kalau: pengaju bisa menarik dan memperbaiki pengajuannya sendiri.

## Di luar cakupan
- Menarik banyak pengajuan sekaligus (belum ada yang meminta)

## Cerita & kriteria

### US-1. Pengajuan bisa ditarik sebelum diproses
Saat baru sadar ada data yang salah, pengaju ingin menarik pengajuannya, supaya bisa memperbaiki tanpa menunggu.

- **AC-1** Diketahui pengajuan berstatus "Menunggu", ketika pengaju menariknya, maka statusnya jadi "Ditarik"
  dan hilang dari antrean penyetuju.
- **AC-2** (gagal) Diketahui penyetuju sudah menyetujui, ketika pengaju menekan Tarik, maka penarikan ditolak dan status terbaru tampil.

## API

### POST /pengajuan/{id}/tarik
Akses: pengaju pemilik

| HTTP | Kode |
|---|---|
| 409 | STATUS_BERUBAH |

## Kasus tepi
| Keadaan | Yang terjadi | AC |
|---|---|---|
| Klik dua kali | permintaan kedua tidak mengubah apa pun | AC-1 |

## Asumsi & pertanyaan
- **Asumsi**: riwayat penarikan disimpan (kalau salah: kolom riwayat dihapus)
- **Pertanyaan** (tidak): apakah penyetuju diberi tahu? · usulan: tidak

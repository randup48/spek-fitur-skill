# Templat spek

Hapus bagian yang tidak relevan, kecuali lima yang wajib: *Tujuan*, *Di luar cakupan*, *Cerita & kriteria*, *Kasus tepi*, *Asumsi & pertanyaan*.

```markdown
# NNN. <Nama fitur>

Status: draf | disetujui | dibangun · Tanggal: YYYY-MM-DD · Terkait: docs/design.md, keputusan NNN

## Tujuan
<Siapa mengalami apa sekarang, dan apa yang berubah untuk mereka.>
Berhasil kalau: <tanda yang bisa diamati atau diukur>

## Di luar cakupan
- <yang mungkin dikira ikut, tapi tidak> (<alasan singkat>)

## Cerita & kriteria

### US-1. <Hasil untuk pengguna>
Saat <situasi>, <peran> ingin <melakukan apa>, supaya <hasil>.

- **AC-1** Diketahui <keadaan awal>, ketika <satu aksi>, maka <hasil yang terlihat>.
- **AC-2** (gagal) Diketahui <…>, ketika <…>, maka <…>.

## Aturan bisnis
| ID | Aturan | Sumber |
|---|---|---|
| AB-1 | | user / regulasi / kode `file:baris` |

## Data
| Field | Tipe | Wajib | Batas | Catatan |
|---|---|---|---|---|

## API
<lihat kontrak-api.md>

## Alur
<sequenceDiagram Mermaid, termasuk satu cabang gagal>

## Hak akses
| Aksi | <Peran A> | <Peran B> | Diperiksa di |
|---|---|---|---|

## Kasus tepi
| Keadaan | Yang terjadi | AC |
|---|---|---|

## Asumsi & pertanyaan
- **Asumsi**: <…> (kalau salah: <akibatnya>)
- **Pertanyaan** (memblokir | tidak): <…> · usulan: <…>
```

## Menulis kriteria
- Satu kriteria, satu "ketika". Dua aksi → dua kriteria.
- "Maka" berisi yang bisa dilihat dari luar: layar, data tersimpan, pesan terkirim. Bukan nama function.
- Sebut nilainya: "PIN salah 5 kali", bukan "terlalu banyak percobaan".

## Contoh terisi (fiktif)

```markdown
### US-1. Pengajuan bisa ditarik sebelum diproses
Saat baru sadar ada data yang salah, pengaju ingin menarik pengajuannya, supaya bisa memperbaiki tanpa menunggu ditolak.

- **AC-1** Diketahui pengajuan berstatus "Menunggu", ketika pengaju menariknya, maka statusnya jadi "Ditarik" dan hilang dari antrean penyetuju.
- **AC-2** (gagal) Diketahui penyetuju menyetujui lebih dulu, ketika pengaju menekan Tarik dari layar yang belum diperbarui, maka penarikan ditolak
  dan layar menampilkan status "Disetujui" yang terbaru.
- **AC-3** Diketahui pengajuan milik orang lain, ketika permintaan tarik dikirim langsung ke API, maka dijawab 404 dan tidak ada yang berubah.
```

AC-2 lahir dari pertanyaan "bagaimana kalau dua orang bertindak bersamaan?", dan AC-3 dari "bagaimana kalau tombolnya dilewati?". Keduanya jarang
muncul di permintaan awal, dan keduanya yang biasanya jadi bug.

```mermaid
sequenceDiagram
  actor P as Pengaju
  participant W as Web
  participant S as API
  P->>W: Tarik pengajuan
  W->>S: POST /pengajuan/{id}/tarik (versi 3)
  alt masih menunggu
    S-->>W: 200, status Ditarik
    W-->>P: Status baru + tombol Perbaiki
  else sudah diputuskan
    S-->>W: 409, status sekarang
    W-->>P: "Sudah disetujui 1 menit lalu"
  end
```

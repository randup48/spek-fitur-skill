# Dasar keputusan

Dari mana aturan di skill ini berasal, seberapa kuat buktinya, dan di mana batasnya. Saat menjelaskan keputusan ke user, sebut tingkatnya:
"standar bilang", "riset menunjukkan", atau "ini pendapat saya".

| Tingkat | Artinya | Sikap |
|---|---|---|
| **A** | standar atau dokumentasi resmi alatnya | ikuti; menyimpang butuh alasan tertulis |
| **B** | riset atau pengujian pengguna yang diterbitkan | ikuti kalau konteksnya mirip |
| **C** | panduan ahli atau sistem desain besar | bawaan yang baik, boleh kalah oleh kebutuhan app |
| **D** | pendapat atau pengalaman, **tanpa sumber** | tawarkan sebagai pilihan, jangan disebut aturan |

Sumber bertanda ✓ dicek 2026-12-23 lewat hasil pencarian (kutipan atau ringkasan halamannya, bukan seluruh isi). Tanpa ✓ = dari versi sebelumnya atau pengetahuan umum, belum dibuka ulang.

## Aturan yang punya dasar

| Aturan | Sumber | Tingkat | Batas / yang membantah |
|---|---|---|---|
| Tulis perilaku, bukan cara membuatnya | [Cucumber: Better Gherkin](https://cucumber.io/docs/bdd/better-gherkin/) ✓ (lewat kutipan) | C | tes: apakah kalimatnya harus berubah kalau implementasinya berubah? |
| Diketahui / Ketika / Maka | [Gherkin reference](https://cucumber.io/docs/gherkin/reference/) ✓ (lewat salinan) | A | format, bukan jaminan isinya benar |
| Kunci idempotensi untuk aksi yang membuat data | [Stripe](https://docs.stripe.com/api/idempotent_requests) ✓ | C | kunci sama + isi berbeda harus ditolak; tentukan masa simpannya |
| Bentuk error seragam | [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) | A | pilihan, bukan kewajiban |
| Hak akses dicek per objek di server | [OWASP API1:2023](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/) | A |  |
| `EventSource` dan SSE | [WHATWG](https://html.spec.whatwg.org/multipage/server-sent-events.html) | A |  |

## Tingkat D: belum punya sumber

- Maksimal 4 pertanyaan per putaran, ukuran kecil/sedang/besar, susunan `templat.md`.
- Daftar `kasus-tepi.md`: dari pengalaman.
- "Sebagian besar bug ada di jalur gagal": terasa benar, tidak punya angka. Jangan dikutip sebagai fakta.

## Menambah atau mengubah aturan
1. Cari sumbernya dulu, termasuk yang **membantah**. Buka halamannya, jangan mengandalkan ingatan atau ringkasan orang.
2. Tulis barisnya di sini: aturan, sumber, tingkat, batas. Tidak ketemu → tingkat D, dan katakan begitu.
3. Sumber saling bertentangan → tulis keduanya, pilih bersama user.
4. Aturan yang terbukti salah **dihapus atau dikoreksi**, lalu dicatat di *Koreksi*.

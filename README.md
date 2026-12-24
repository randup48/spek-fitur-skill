# spek-fitur

Ide atau `docs/design.md` jadi spek yang siap dibangun dan diuji: cerita, kriteria, kontrak API, kasus tepi.

Mode: `tulis` · `audit` · `pecah`

## Pasang

```bash
git clone https://github.com/randup48/spek-fitur-skill ~/.claude/skills/spek-fitur
```

Lalu di Claude Code: `/spek-fitur tulis tarik pengajuan`.

## Alat

```bash
node scripts/cek-spek.mjs docs/spek
```

Bagian dari satu keluarga: product-design → identitas-brand → spek-fitur → angular-rapi → copywriter-human → ui-polish → uji-alur → siap-rilis, dan bedah-bug kapan saja.

## Referensi & kredit

Skill ini berdiri di atas karya orang lain. Terima kasih untuk:

- **Cucumber**: [Better Gherkin](https://cucumber.io/docs/bdd/better-gherkin/) · [Gherkin Reference](https://cucumber.io/docs/gherkin/reference/)
- **Stripe**: [Idempotent Requests](https://docs.stripe.com/api/idempotent_requests)
- **IETF**: [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457)
- **OWASP**: [API1:2023](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)
- **WHATWG**: [Server-sent Events](https://html.spec.whatwg.org/multipage/server-sent-events.html)

Aturannya ditulis ulang dengan kata sendiri; kesalahan tafsir tanggung jawab skill ini. Hak cipta dan merek milik pemiliknya masing-masing, dan pencantuman
di sini bukan berarti mereka mendukung atau terkait dengan skill ini. Kekuatan bukti dan batas tiap aturan ada di [reference/dasar.md](reference/dasar.md).

#!/usr/bin/env node
// Uji mandiri cek-spek.mjs: kesalahan di fixtures/salah.md harus tertangkap, fixtures/ok.md harus bersih.
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const run = (f) => JSON.parse(spawnSync(process.execPath, [join(here, 'cek-spek.mjs'), join(here, 'fixtures', f), '--json'], { encoding: 'utf8' }).stdout);
const EXPECT = ['"Di luar cakupan" belum ada', '"Kasus tepi" kosong', 'tanda berhasil', 'AC-1 dipakai dua kali', 'kata kabur "cepat"', 'tidak punya bagian Diketahui', 'US-1 hanya berisi jalur sukses',
  'US-2 belum punya kriteria', 'GET /laporan belum punya daftar error', 'siapa yang boleh memanggil', 'TBD', 'pertanyaan yang memblokir'];
let fail = 0;
const bad = run('salah.md');
for (const t of EXPECT) if (!bad.some((f) => f.text.includes(t))) { fail++; console.log(`GAGAL tidak tertangkap: ${t}`); }
for (const f of run('ok.md')) { fail++; console.log(`GAGAL salah tangkap di ok.md:${f.line} ${f.text}`); }
console.log(fail ? `\n${fail} gagal` : `lulus · ${EXPECT.length} pola tertangkap, ok.md bersih`);
process.exitCode = fail ? 1 : 0;

#!/usr/bin/env node
// Cek bentuk spek fitur: bagian wajib, ID, kelengkapan kriteria, kata kabur. Isi yang salah tetap harus dibaca manusia.
// Pakai: node cek-spek.mjs <file|folder> [--json]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const target = args.find((a) => !a.startsWith('--')) ?? 'docs/spek';
if (!existsSync(target)) { console.error(`Tidak ada: ${target}`); process.exit(2); }
const files = statSync(target).isDirectory() ? readdirSync(target).filter((f) => f.endsWith('.md') && f !== 'README.md').map((f) => join(target, f)) : [target];

const WAJIB = [['Tujuan', /^##\s+Tujuan/im], ['Di luar cakupan', /^##\s+Di luar cakupan/im], ['Cerita & kriteria', /^##\s+Cerita/im], ['Kasus tepi', /^##\s+Kasus tepi/im], ['Asumsi & pertanyaan', /^##\s+Asumsi/im]];
const KABUR = /\b(cepat|mudah|sesuai|optimal|efisien|user[- ]friendly|responsif|aman|baik|wajar|secukupnya|terlalu (?:banyak|lama|besar)|beberapa|dll|dsb|dan sebagainya|dan lain-lain|segera|normal|seperti biasa|dengan benar|as needed|etc)\b/i;
const found = [];

for (const file of files) {
  const raw = readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
  // contoh JSON/diagram tidak dibaca sebagai aturan; panjangnya dipertahankan supaya nomor baris tetap benar
  const src = raw.replace(/```[\s\S]*?```/g, (m) => m.replace(/[^\n]/g, ' '));
  const line = (i) => src.slice(0, i).split('\n').length;
  const add = (level, l, text) => found.push({ level, file, line: l, text });

  for (const [n, re] of WAJIB) {
    const m = src.match(re);
    if (!m) { add('P1', 1, `Bagian "${n}" belum ada`); continue; }
    const rest = src.slice(m.index + m[0].length);
    const body = rest.slice(rest.indexOf('\n') + 1).split(/^## /m)[0];
    if (!body.trim()) add('P1', line(m.index), `Bagian "${n}" kosong`);
  }
  if (/^##\s+Tujuan/im.test(src) && !/berhasil kalau/i.test(src)) add('P2', line(src.search(/^##\s+Tujuan/im)), 'Tujuan belum menyebut tanda berhasil ("Berhasil kalau: …")');

  const ids = new Map();
  for (const m of src.matchAll(/^(?:###\s+(US-\d+)|\s*[-*]\s+\*\*(AC-\d+)\*\*|\|\s*(AB-\d+)\s*\|)/gm)) {
    const id = m[1] ?? m[2] ?? m[3];
    if (ids.has(id)) add('P1', line(m.index), `${id} dipakai dua kali (pertama di baris ${ids.get(id)})`);
    else ids.set(id, line(m.index));
  }

  const stories = [...src.matchAll(/^###\s+(US-\d+)[^\n]*\n([\s\S]*?)(?=^#{2,3}\s|(?![\s\S]))/gm)];
  if (!stories.length) add('P1', 1, 'Belum ada cerita (### US-1. …)');
  for (const s of stories) {
    const acs = [...s[2].matchAll(/^[ \t]*[-*]\s+\*\*(AC-\d+)\*\*([\s\S]*?)(?=\n[ \t]*[-*]\s|\n[ \t]*\n|(?![\s\S]))/gm)];
    const at = line(s.index);
    if (!acs.length) { add('P1', at, `${s[1]} belum punya kriteria (AC)`); continue; }
    if (!acs.some((a) => /gagal|ditolak|tidak (?:bisa|sah|valid|ada)|error|salah|\b4\d\d\b|\b5\d\d\b/i.test(a[2]))) add('P2', at, `${s[1]} hanya berisi jalur sukses`);
    const bodyAt = s.index + s[0].indexOf(s[2]);
    for (const a of acs) {
      const l = line(bodyAt + a.index);
      const t = a[2];
      const miss = [['Diketahui', /\b(diketahui|given)\b/i], ['Ketika', /\b(ketika|when)\b/i], ['Maka', /\b(maka|then)\b/i]].filter(([, re]) => !re.test(t)).map(([n]) => n);
      if (miss.length) { add('P1', l, `${a[1]} tidak punya bagian ${miss.join(', ')}`); continue; }
      const then = t.slice(t.search(/\b(maka|then)\b/i));
      const v = then.match(KABUR);
      if (v) add('P1', l, `${a[1]} memakai kata kabur "${v[0]}" di hasilnya: ganti dengan angka atau keadaan yang bisa dilihat`);
      if ((t.match(/\b(ketika|when)\b/gi) ?? []).length > 1) add('P2', l, `${a[1]} berisi lebih dari satu "ketika": pisahkan`);
    }
  }

  for (const m of src.matchAll(/^###\s+((?:GET|POST|PUT|PATCH|DELETE)\s+\S+)[^\n]*\n([\s\S]*?)(?=^#{2,3}\s|(?![\s\S]))/gm)) {
    if (!/\b[45]\d\d\b/.test(m[2])) add('P1', line(m.index), `${m[1]} belum punya daftar error`);
    if (!/akses|peran|role/i.test(m[2])) add('P2', line(m.index), `${m[1]} belum menyebut siapa yang boleh memanggil`);
  }

  for (const m of src.matchAll(/\b(TBD|TODO|menyusul|belum ditentukan)\b|<(?:[^<>\n]*…[^<>\n]*|situasi|peran|hasil|nama fitur)>/gi)) add('P2', line(m.index), `Masih berisi "${m[0]}": isi, atau pindahkan ke Pertanyaan`);
  const approved = /^Status:\s*(disetujui|dibangun)\b(?!\s*\|)/im.test(src);
  const block = src.search(/\*\*Pertanyaan\*\*\s*\(memblokir\)/i);
  if (approved && block >= 0) add('P1', line(block), 'Status sudah disetujui, tapi masih ada pertanyaan yang memblokir');
}
found.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
if (asJson) console.log(JSON.stringify(found, null, 1));
else {
  for (const f of found) console.log(`${f.level} ${f.file}:${f.line} ${f.text}`);
  console.log(found.length ? `\n${found.length} temuan di ${files.length} file` : `bersih · ${files.length} file`);
}
process.exitCode = found.some((f) => f.level === 'P1') ? 1 : 0;

#!/usr/bin/env node
/**
 * CafeHopping — Validasi data/cafes.js
 * Jalankan: node scripts/validate-cafes.js
 * Exit code: 0 = lolos (boleh ada peringatan), 1 = ada error
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const FILE = path.join(__dirname, "..", "data", "cafes.js");

// 15 area (Perda Kota Pekanbaru No. 2/2020)
const AREA_RESMI = [
  "Pekanbaru Kota", "Sukajadi", "Sail", "Lima Puluh", "Senapelan",
  "Bukit Raya", "Marpoyan Damai", "Payung Sekaki", "Tenayan Raya", "Kulim",
  "Binawidya", "Tuah Madani", "Rumbai", "Rumbai Barat",
  "Duri", // di luar Kota Pekanbaru (Kec. Mandau, Kab. Bengkalis)
];

const errors = [];
const warnings = [];
let cafes, mapping;
try {
  const box = {};
  vm.createContext(box);
  vm.runInContext(
    fs.readFileSync(FILE, "utf8") + "\n;this.C = CAFES; this.M = AREA_ALIAS;",
    box
  );
  cafes = box.C;
  mapping = box.M;
} catch (err) {
  console.error(`❌ Gagal memuat file: ${err.message}`);
  process.exit(1);
}

const ids = new Set();
const names = new Set();
const text = (v) => typeof v === "string" && v.trim() !== "";

cafes.forEach((c, i) => {
  const label = `[id ${c.id ?? "?"}] ${c.name ?? `entri ke-${i + 1}`}`;
  const err = (m) => errors.push(`${label}: ${m}`);

  if (!Number.isInteger(c.id)) err("'id' harus angka bulat");
  else if (ids.has(c.id)) err("'id' duplikat");
  ids.add(c.id);

  ["name", "area", "price", "emoji", "menu"].forEach((f) => {
    if (!text(c[f])) err(`'${f}' kosong`);
  });
  if (text(c.name)) {
    const key = c.name.trim().toLowerCase();
    if (names.has(key)) err("nama duplikat");
    names.add(key);
  }

  if (!(c.rating >= 1 && c.rating <= 5)) err("'rating' harus 1–5");

  const p = /^Rp(\d+)k–(\d+)k$/.exec(c.price || "");
  if (!p) err(`format 'price' salah: ${c.price}`);
  else if (Number(p[1]) > Number(p[2])) err("harga minimum lebih besar dari maksimum");

  if (!(Number.isInteger(c.open) && Number.isInteger(c.close) &&
        c.open >= 0 && c.open <= 23 && c.close >= 1 && c.close <= 24 && c.open !== c.close))
    err(`jam tidak valid: ${c.open}–${c.close}`);

  if (!Array.isArray(c.vibes) || c.vibes.length === 0) err("'vibes' harus array berisi");
  else if (c.vibes.includes("24 Jam") !== (c.open === 0 && c.close === 24))
    err("tag '24 Jam' tidak cocok dengan jam buka");

  ["c1", "c2"].forEach((f) => {
    if (!/^#[0-9a-f]{6}$/i.test(c[f] || "")) err(`'${f}' bukan warna hex`);
  });

  if (!(c.kelurahan in mapping)) err(`area '${c.kelurahan}' belum ada di AREA_ALIAS`);
  else if (c.area !== "Belum Dicek" && !AREA_RESMI.includes(c.area))
    err(`area tidak dikenal: ${c.area}`);
});

const unknown = cafes.filter((c) => c.area === "Belum Dicek").length;
if (unknown) warnings.push(`${unknown} cafe area-nya masih "Belum Dicek"`);

console.log(`📊 Total entri: ${cafes.length}`);
warnings.forEach((w) => console.log(`⚠️  ${w}`));
errors.forEach((e) => console.log(`❌ ${e}`));
console.log(errors.length ? `\nGAGAL: ${errors.length} error` : "✅ Lolos validasi");
process.exit(errors.length ? 1 : 0);

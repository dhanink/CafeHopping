#!/usr/bin/env node
/**
 * CafeHopping — Validasi data/cafes.js
 *
 * Jalankan:
 *   node scripts/validate-cafes.js
 *
 * Exit code:
 *   0 = semua valid (mungkin ada warning, tapi tetap lolos)
 *   1 = ada error → commit/PR harus diperbaiki dulu
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const CAFES_FILE = path.join(__dirname, "..", "data", "cafes.js");

const KECAMATAN_ALLOWED = [
  "Pekanbaru Kota",
  "Sukajadi",
  "Sail",
  "Lima Puluh",
  "Senapelan",
  "Bukit Raya",
  "Marpoyan Damai",
  "Tampan",
  "Payung Sekaki",
  "Rumbai",
  "Rumbai Pesisir",
  "Tenayan Raya",
  "Kulim",
  "Binawidya",
];

const VIBE_ALLOWED = [
  "WFC",
  "Nongkrong",
  "Estetik",
  "Outdoor",
  "Ramah Dompet",
  "Live Music",
  "Tenang",
];

const REQUIRED_FIELDS = [
  "nama",
  "kecamatan",
  "vibe",
  "jam",
  "harga",
  "menu",
  "alamat",
];

function isValidJam(jam) {
  if (/^24\s*Jam$/i.test(jam.trim())) return true;
  const m = jam.trim().match(/^(\d{2}):(\d{2})\s*-\s*(\d{2}):(\d{2})$/);
  if (!m) return false;
  const [h1, m1, h2, m2] = [
    Number(m[1]),
    Number(m[2]),
    Number(m[3]),
    Number(m[4]),
  ];
  return h1 <= 23 && h2 <= 23 && m1 <= 59 && m2 <= 59;
}

function loadCafes(file) {
  const code = fs.readFileSync(file, "utf8");
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: "cafes.js" });
  if (!Array.isArray(sandbox.window.CAFES)) {
    throw new Error("window.CAFES bukan array — cek format file");
  }
  return sandbox.window.CAFES;
}

function validate(cafes) {
  const errors = [];
  const warnings = [];
  const seenNames = new Map();

  cafes.forEach((cafe, i) => {
    const label =
      cafe && cafe.nama ? `[${i}] ${cafe.nama}` : `[${i}] (tanpa nama)`;

    if (typeof cafe !== "object" || cafe === null) {
      errors.push(`${label}: entri bukan objek`);
      return;
    }

    // Required fields
    REQUIRED_FIELDS.forEach((field) => {
      const val = cafe[field];
      if (val === undefined || val === null || val === "") {
        errors.push(`${label}: field '${field}' kosong atau tidak ada`);
      }
    });

    // Nama
    if (typeof cafe.nama === "string") {
      if (cafe.nama.trim().length < 2) {
        errors.push(`${label}: nama terlalu pendek (min 2 karakter)`);
      }
      const key = cafe.nama.trim().toLowerCase();
      if (seenNames.has(key)) {
        errors.push(
          `${label}: nama duplikat dengan entri [${seenNames.get(key)}]`
        );
      } else {
        seenNames.set(key, i);
      }
      if (/\(.+\)$/.test(cafe.nama)) {
        warnings.push(
          `${label}: nama berakhiran "(...)" — pastikan ini bukan disambiguasi duplikat`
        );
      }
    }

    // Kecamatan
    if (cafe.kecamatan && !KECAMATAN_ALLOWED.includes(cafe.kecamatan)) {
      errors.push(
        `${label}: kecamatan '${
          cafe.kecamatan
        }' tidak dikenali. Pilihan: ${KECAMATAN_ALLOWED.join(", ")}`
      );
    }

    // Vibe
    if (cafe.vibe !== undefined) {
      if (!Array.isArray(cafe.vibe)) {
        errors.push(`${label}: 'vibe' harus berupa array`);
      } else if (cafe.vibe.length === 0) {
        errors.push(`${label}: 'vibe' tidak boleh array kosong`);
      } else {
        cafe.vibe.forEach((v) => {
          if (!VIBE_ALLOWED.includes(v)) {
            warnings.push(
              `${label}: vibe '${v}' tidak dikenali (boleh, tapi tidak muncul di dropdown filter)`
            );
          }
        });
      }
    }

    // Jam
    if (cafe.jam && !isValidJam(cafe.jam)) {
      errors.push(
        `${label}: format 'jam' tidak valid ('${cafe.jam}'). Gunakan "HH:MM - HH:MM" atau "24 Jam"`
      );
    }

    // Harga (warning saja)
    if (cafe.harga && !/^Rp/i.test(cafe.harga)) {
      warnings.push(
        `${label}: 'harga' sebaiknya diawali "Rp" (contoh: "Rp15.000 - Rp35.000")`
      );
    }

    // Maps (opsional)
    if (cafe.maps !== undefined) {
      if (typeof cafe.maps !== "string" || !/^https?:\/\//.test(cafe.maps)) {
        errors.push(`${label}: 'maps' harus URL http(s)`);
      } else if (!/google\.com\/maps|maps\.app\.goo\.gl/.test(cafe.maps)) {
        warnings.push(`${label}: 'maps' bukan link Google Maps`);
      }
    }
  });

  return { errors, warnings };
}

function main() {
  console.log("🔍 Validasi data/cafes.js...\n");

  let cafes;
  try {
    cafes = loadCafes(CAFES_FILE);
  } catch (err) {
    console.error(`❌ Gagal memuat file: ${err.message}`);
    process.exit(1);
  }

  console.log(`📊 Total entri: ${cafes.length}`);
  const uniqKec = new Set(cafes.map((c) => c.kecamatan).filter(Boolean));
  console.log(
    `📍 Kecamatan terpakai: ${uniqKec.size} dari ${KECAMATAN_ALLOWED.length}\n`
  );

  const { errors, warnings } = validate(cafes);

  if (warnings.length > 0) {
    console.log(`⚠️  ${warnings.length} peringatan:`);
    warnings.forEach((w) => console.log(`   - ${w}`));
    console.log("");
  }

  if (errors.length > 0) {
    console.log(`❌ ${errors.length} error:`);
    errors.forEach((e) => console.log(`   - ${e}`));
    console.log("\nValidasi GAGAL. Perbaiki error di atas sebelum commit.");
    process.exit(1);
  }

  console.log("✅ Semua entri valid!");
  process.exit(0);
}

main();

// Open Bar: info lowongan kerja seputar cafe (barista, floor, kasir, dll). Kosongkan jadi [] kalau tidak ada, bagian Open Bar otomatis hilang.
// title   : posisi, misalnya "Barista", "Floor", "Kasir"
// cafe/area : opsional (kosongkan "" kalau belum ada)
// desc    : deskripsi singkat / syarat
// closes  : "2026-12-31" batas pendaftaran (kosongkan "" kalau belum pasti). Lowongan yang sudah lewat otomatis hilang.
// contact : { name, wa } opsional, memunculkan tombol "Lamar via WhatsApp"
// soon    : true menampilkan label "Coming Soon". Hapus baris itu kalau lowongan sudah dibuka.
const JOBS = [
  {
    title: "Barista",
    cafe: "",
    area: "",
    desc: "Lowongan barista segera dibuka. Pantau terus bagian ini, bro.",
    emoji: "☕",
    c1: "#FDE68A",
    c2: "#B45309",
    soon: true
  }
];

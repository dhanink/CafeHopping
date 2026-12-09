// Daftar event. Kosongkan jadi [] kalau tidak ada event, bagian Event otomatis hilang.
// date  : format "2026-12-20" (kosongkan "" kalau belum pasti). Event yang sudah lewat otomatis hilang.
// soon  : true menampilkan label "Coming Soon". Hapus baris itu kalau pendaftaran/jadwal sudah pasti.
const EVENTS = [
  {
    title: "Manual Brew Competition",
    date: "",
    place: "",
    desc: "Adu seduh manual antar home brewer dan barista.",
    emoji: "🏆",
    c1: "#FDE68A",
    c2: "#F59E0B",
    soon: true
  },
  {
    title: "Workshop Barista",
    date: "",
    place: "",
    desc: "Belajar dasar espresso, steam susu, dan latte art.",
    emoji: "☕",
    c1: "#C4B5FD",
    c2: "#7C3AED",
    soon: true
  }
];

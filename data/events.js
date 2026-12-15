// Daftar event. Kosongkan jadi [] kalau tidak ada event, bagian Event otomatis hilang.
// date  : format "2026-12-20" (kosongkan "" kalau belum pasti). Event yang sudah lewat otomatis hilang.
// prize/fee/contact/map/instagram/rules/flyers : opsional, tampil di popup event kalau diisi.
// soon  : true menampilkan label "Coming Soon". Hapus baris itu kalau pendaftaran/jadwal sudah pasti.
const EVENTS = [
  {
    title: "Latte Art Battle",
    date: "2026-12-22",
    place: "Breuu Coffee",
    desc: "Adu kreasi latte art antar barista dan pecinta kopi. Bagian dari Bar Back Days Callout. Total hadiah Rp8.000.000. Peserta yang tidak berhasil ke babak final berkesempatan mengikuti Kopi Susu Challenge di hari yang sama. Rules dan ketentuan lengkap ada di Instagram @barebackdays.",
    emoji: "🎨",
    c1: "#FBCFE8",
    c2: "#DB2777",
    prize: "Rp8.000.000",
    fee: "Rp200.000",
    contact: { name: "Taufik", wa: "081364556188" },
    map: "https://maps.app.goo.gl/7D8xswZAdDSzqME68",
    flyers: ["assets/events/latte-art-battle-full.jpg", "assets/events/latte-art-battle-2.jpg"],
    rules: "barebackdays",
    instagram: "breuu.coffee"
  },
  {
    title: "Kopi Susu Challenge",
    date: "2026-12-22",
    place: "Breuu Coffee",
    desc: "Adu racikan kopi susu terbaik. Khusus peserta Latte Art Battle yang tidak berhasil ke babak final. Untuk bisa ikut, peserta wajib mendaftar Latte Art Battle terlebih dahulu. Bagian dari Bar Back Days Callout, by Leton Coffee, missibu, dan VØYA. Rules dan ketentuan lengkap ada di Instagram @barebackdays.",
    emoji: "🥛",
    c1: "#E9D5FF",
    c2: "#9333EA",
    prize: "Uang tunai dari missibu, VØYA, dan Leton Coffee",
    flyers: ["assets/events/kopi-susu-challenge-full.jpg"],
    contact: { name: "Taufik", wa: "081364556188" },
    map: "https://maps.app.goo.gl/7D8xswZAdDSzqME68",
    rules: "barebackdays",
    instagram: "breuu.coffee"
  },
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

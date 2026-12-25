// Space Behind the Bar: info lowongan kerja seputar cafe (barista, floor, kasir, dll). Kosongkan jadi [] kalau tidak ada, bagian Space Behind the Bar otomatis hilang.
// title   : posisi, misalnya "Barista", "Floor", "Kasir"
// cafe/area : opsional (kosongkan "" kalau belum ada)
// desc    : deskripsi singkat
// reqs    : daftar syarat (opsional), tiap item satu baris poin
// posted  : "2026-12-22" tanggal lowongan ditambahkan. Setelah 7 hari, lowongan hilang satu per hari mulai dari yang paling bawah di daftar.
// closes  : "2026-12-31" batas pendaftaran (kosongkan "" kalau belum pasti). Lowongan yang sudah lewat otomatis hilang.
// contact : { wa, email, subject, address, form, instagram } semuanya opsional.
//           form      -> tombol "Isi Form Pendaftaran" (link Google Form dan sejenisnya)
//           instagram -> tombol Instagram (isi username tanpa @)
//           wa      -> tombol "Lamar via WhatsApp"
//           email   -> tombol "Kirim CV via Email" (subject = judul email)
//           address -> tulisan "Kirim lamaran ke: ..."
// soon    : true menampilkan label "Coming Soon". Hapus baris itu kalau lowongan sudah dibuka.
const JOBS = [
  {
    title: "Barista, Cashier & Floor Crew",
    cafe: "Caleb's Boulangerie & Eatery",
    posted: "2026-12-22",
    logo: "assets/logos/calebs.png",
    area: "Payung Sekaki",
    desc: "Caleb's Boulangerie & Eatery membuka lowongan untuk posisi Barista, Cashier, dan Floor Crew. Kirim CV dan portfolio terbaru kamu lewat email.",
    reqs: ["Pria/Wanita", "Good Looking & Good Attitude", "Bersedia bekerja secara shift, termasuk weekend & hari libur.", "Berpengalaman di bidang F&B menjadi nilai tambah (fresh graduate dipersilakan melamar)."],
    emoji: "🥐",
    c1: "#BBF7D0",
    c2: "#15803D",
    contact: { email: "calebscentral24@gmail.com", subject: "Lamaran Caleb's" }
  },
  {
    title: "Barista, Cashier & Floor Crew",
    cafe: "Baliga House & Atelier",
    posted: "2026-12-22",
    logo: "assets/logos/baliga.png",
    area: "Marpoyan Damai",
    desc: "Baliga House & Atelier membuka lowongan untuk posisi Barista, Cashier, dan Floor Crew. Kirim CV lewat email dengan subject format POSISI - NAMA LENGKAP (contoh: Barista - Yogi Prayoga).",
    emoji: "🏡",
    c1: "#FDE68A",
    c2: "#B45309",
    contact: { email: "baligacreative@gmail.com", subject: "POSISI - NAMA LENGKAP" }
  },
  {
    title: "Barista (Batch 2)",
    cafe: "Bean There All Day",
    posted: "2026-12-20",
    logo: "assets/logos/beanthere.png",
    area: "Payung Sekaki",
    desc: "Bean There membuka open recruitment batch 2 untuk posisi barista. Daftar lewat form di bawah.",
    emoji: "🫘",
    c1: "#E7E5E4",
    c2: "#78350F",
    contact: { form: "https://forms.gle/XAaCgK41d36NbofE6", instagram: "beanthere.id" }
  },
  {
    title: "Barista",
    cafe: "Kopi Pao",
    posted: "2026-12-20",
    logo: "assets/logos/kopipao.png",
    area: "Payung Sekaki",
    desc: "Kopi Pao membuka lowongan barista. Kirim CV lewat WhatsApp, atau datang langsung ke alamat di bawah.",
    emoji: "🥟",
    c1: "#FECACA",
    c2: "#B91C1C",
    contact: { wa: "+6282259119910", address: "Jl. Riau Ujung No. 88, Pekanbaru" }
  },
  {
    title: "Crew",
    cafe: "SoJus",
    posted: "2026-12-20",
    logo: "assets/logos/sojus.png",
    area: "Pekanbaru",
    desc: "SoJus membuka lowongan crew. Kirim CV lewat email, atau hubungi lewat WhatsApp (WA only).",
    emoji: "🍹",
    c1: "#FED7AA",
    c2: "#EA580C",
    contact: { wa: "+628216705438", email: "sopbuahjus.id@gmail.com", subject: "Lamaran Crew SoJus", instagram: "sojus.idn" }
  },
  {
    title: "Barista",
    cafe: "Virza Cafe",
    posted: "2026-12-20",
    logo: "assets/logos/virza.png",
    area: "Pekanbaru",
    desc: "Virza Cafe membuka lowongan barista. Kirim CV lewat email dengan subjek NAMA_POSISI (contoh: BUDI_BARISTA).",
    emoji: "☕",
    c1: "#FDE68A",
    c2: "#B45309",
    contact: { email: "virzacaferoastery@gmail.com", subject: "NAMA_BARISTA" }
  },
  {
    title: "Barista & Steward",
    cafe: "Warisan Uncle",
    posted: "2026-12-20",
    logo: "assets/logos/warisan.png",
    area: "Pekanbaru",
    desc: "Warisan Uncle membuka lowongan barista dan steward. Kirim lamaran langsung ke alamat di bawah.",
    emoji: "🍵",
    c1: "#D9F99D",
    c2: "#4D7C0F",
    contact: { address: "Komplek Citraland, Ruko SS, Jl. Soekarno-Hatta No. 11 & 12" }
  },
  {
    title: "Barista",
    cafe: "CSO Cafe",
    posted: "2026-12-20",
    logo: "assets/logos/cso.png",
    area: "Senapelan",
    desc: "CSO Cafe Pekanbaru membuka lowongan barista. Kirim CV atau hubungi lewat WhatsApp.",
    emoji: "☕",
    c1: "#BFDBFE",
    c2: "#1D4ED8",
    contact: { wa: "0822-8999-8255", address: "Jalan Mutiara No. 1L, RT 03/RW 06, Kel. Padang Terubuk, Kec. Senapelan, Pekanbaru" }
  }
];

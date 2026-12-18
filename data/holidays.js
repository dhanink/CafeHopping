// Tema hari besar nasional. Di hari biasa web memakai tema default; saat hari besar tiba, warna,
// banner ucapan, dan emoji di hero berganti otomatis, lalu kembali normal setelah lewat.
//
// Cara tambah hari besar baru: tambahkan satu baris di HOLIDAYS.
//   name     : nama hari besar
//   date     : "2027-03-10" (tanggal mulai, WIB)
//   end      : "2027-03-11" (opsional, kalau lebih dari 1 hari)
//   yearly   : true kalau tanggalnya tetap tiap tahun (1 Jan, 17 Agu, 25 Des), jadi tidak perlu diisi ulang
//   theme    : salah satu kunci di THEMES
//   lead     : berapa hari sebelum tanggalnya tema sudah aktif (default 2)
//   greeting : tulisan di banner
// Preview tanpa menunggu harinya: buka web dengan ?tema=natal (atau imlek, islami, merdeka, ...). ?tema=off untuk mematikan.
//
// bunting: true = hiasan umbul-umbul merah-putih (dipakai tema Merdeka, tanpa emoji ramai).
// garland = untaian hiasan di bawah navbar (ikut terlihat saat scroll), tile = pola samar di latar seluruh halaman.
// Bendera Indonesia ditulis "🇮🇩" di sini, tapi digambar dengan CSS karena emoji bendera tidak tampil di Windows/Linux.
// Ornamen: fall = emoji yang melayang pelan di latar, corners = hiasan kiri/kanan hero, flow = "down" (jatuh) atau "up" (naik), count = jumlah.
// Tiap tema punya warna untuk mode terang (light) dan gelap (dark); yang tidak diisi tetap pakai warna default.
const THEMES = {
  natal: {
    emoji: "🎄", deco: "🎅",
    garland: ["🎄","⭐","🎁","❄️","🔔","🍪"], tile: ["🎄","🎁"],
    fall: ["❄️","🎄","⭐","🎁"], corners: ["🎄","🎅"], flow: "down", count: 16,
    light: { "--bg":"#fff5f3", "--pink":"#e63946", "--yellow":"#ffd166", "--mint":"#7bd88f", "--purple":"#2f9e6b", "--blue":"#bfe3d0", "--orange":"#f4a261", "--chip-hover":"#bfe3d0", "--nav-bg":"rgba(255,245,243,0.88)" },
    dark:  { "--bg":"#0f1a14", "--pink":"#ff6b6b", "--yellow":"#ffd98a", "--mint":"#7ee0a0", "--purple":"#4cc38a", "--blue":"#9fd9bd", "--orange":"#ffb870", "--chip-hover":"#1f3a2c", "--nav-bg":"rgba(15,26,20,0.85)", "--card":"#16251c", "--chip-bg":"#1c3025", "--dash":"#2b4a39" }
  },
  tahunbaru: {
    emoji: "🎆", deco: "🥳",
    garland: ["🎆","🥳","✨","🎉","🥂","🎇"], tile: ["🎆","🎉"],
    fall: ["🎆","✨","🎉","🎊"], corners: ["🎇","🥳"], flow: "down", count: 16,
    light: { "--bg":"#fffaf0", "--pink":"#ff6fb5", "--yellow":"#ffd23f", "--mint":"#80ffdb", "--purple":"#7c5cff", "--blue":"#a5b8ff", "--chip-hover":"#a5b8ff", "--nav-bg":"rgba(255,250,240,0.88)" },
    dark:  { "--bg":"#0a0a1f", "--pink":"#ff7ac0", "--yellow":"#ffe066", "--mint":"#86f5d8", "--purple":"#9d86ff", "--blue":"#a5b8ff", "--chip-hover":"#26265a", "--nav-bg":"rgba(10,10,31,0.85)", "--card":"#14143a", "--chip-bg":"#1c1c4a", "--dash":"#30306b" }
  },
  imlek: {
    emoji: "🧧", deco: "🏮",
    garland: ["🏮","🧧","🐉","✨","🍊","🏮"], tile: ["🏮","🧧"],
    fall: ["🏮","🧧","✨"], corners: ["🏮","🏮"], flow: "up", count: 12,
    light: { "--bg":"#fff3ef", "--pink":"#e63329", "--yellow":"#ffc933", "--mint":"#ffd9a0", "--purple":"#c2410c", "--blue":"#ffcfb8", "--orange":"#ff9f1c", "--chip-hover":"#ffcfb8", "--nav-bg":"rgba(255,243,239,0.88)" },
    dark:  { "--bg":"#1a0b0b", "--pink":"#ff5a4d", "--yellow":"#ffd45c", "--mint":"#ffd9a0", "--purple":"#ff8a4c", "--blue":"#ffb89a", "--orange":"#ffb347", "--chip-hover":"#4a1c18", "--nav-bg":"rgba(26,11,11,0.85)", "--card":"#2a1212", "--chip-bg":"#3a1818", "--dash":"#5a2a22" }
  },
  islami: {
    emoji: "🌙", deco: "🕌",
    garland: ["🌙","⭐","🕌","✨","🌟","🕋"], tile: ["🌙","⭐"],
    fall: ["🌙","⭐","✨"], corners: ["🕌","🌙"], flow: "down", count: 12,
    light: { "--bg":"#f3fbf4", "--pink":"#1f9d6b", "--yellow":"#f2c14e", "--mint":"#9be7c4", "--purple":"#0f766e", "--blue":"#b7e4d6", "--orange":"#e9b44c", "--chip-hover":"#b7e4d6", "--nav-bg":"rgba(243,251,244,0.88)" },
    dark:  { "--bg":"#08130f", "--pink":"#3ddc97", "--yellow":"#ffd98a", "--mint":"#8cf0c4", "--purple":"#3ec1b3", "--blue":"#9fdcc9", "--orange":"#ffcc66", "--chip-hover":"#17382c", "--nav-bg":"rgba(8,19,15,0.85)", "--card":"#10231b", "--chip-bg":"#163025", "--dash":"#25503d" }
  },
  merdeka: {
    emoji: "🇮🇩", deco: "🎉",
    bunting: true, fall: [], corners: [], garland: [], tile: [], flow: "up", count: 0,
    light: { "--bg":"#fff5f5", "--pink":"#e11d2e", "--yellow":"#ffc2c8", "--mint":"#ffd0d4", "--purple":"#be123c", "--blue":"#ffe0e3", "--orange":"#ff6b6b", "--chip-hover":"#ffd0d4", "--nav-bg":"rgba(255,245,245,0.88)" },
    dark:  { "--bg":"#170a0c", "--pink":"#ff4d5e", "--yellow":"#ffe9ea", "--mint":"#ffb3ba", "--purple":"#ff6b81", "--blue":"#ffc2c8", "--orange":"#ff8a8a", "--chip-hover":"#431a20", "--nav-bg":"rgba(23,10,12,0.85)", "--card":"#251014", "--chip-bg":"#34161b", "--dash":"#59262e" }
  },
  waisak: {
    emoji: "🪷", deco: "🕯️",
    garland: ["🪷","🕯️","🪷","✨","🙏","🕯️"], tile: ["🪷","🕯️"],
    fall: ["🪷","🕯️","✨"], corners: ["🪷","🪷"], flow: "up", count: 10,
    light: { "--bg":"#fffaee", "--pink":"#f08c00", "--yellow":"#ffd43b", "--mint":"#ffe8a3", "--purple":"#d9480f", "--blue":"#ffe0b2", "--orange":"#ff922b", "--chip-hover":"#ffe0b2", "--nav-bg":"rgba(255,250,238,0.88)" },
    dark:  { "--bg":"#16100a", "--pink":"#ffa94d", "--yellow":"#ffe066", "--mint":"#ffe8a3", "--purple":"#ff8a4c", "--blue":"#ffd8a8", "--orange":"#ffb347", "--chip-hover":"#44301a", "--nav-bg":"rgba(22,16,10,0.85)", "--card":"#21170d", "--chip-bg":"#30220f", "--dash":"#554020" }
  },
  nyepi: {
    emoji: "🕯️", deco: "🤫",
    garland: ["🕯️","🌙","✨","🕯️","🌙","✨"], tile: ["🕯️","🌙"],
    fall: ["🕯️","✨"], corners: ["🕯️","🌙"], flow: "down", count: 6,
    light: { "--bg":"#f4f4fb", "--pink":"#6366f1", "--yellow":"#e9d8a6", "--mint":"#c7d2fe", "--purple":"#4338ca", "--blue":"#dbe0ff", "--orange":"#a5b4fc", "--chip-hover":"#dbe0ff", "--nav-bg":"rgba(244,244,251,0.88)" },
    dark:  { "--bg":"#0b0b1a", "--pink":"#818cf8", "--yellow":"#f1e0b0", "--mint":"#b4c0ff", "--purple":"#a5b4fc", "--blue":"#c7d2fe", "--orange":"#a5b4fc", "--chip-hover":"#25254f", "--nav-bg":"rgba(11,11,26,0.85)", "--card":"#14142e", "--chip-bg":"#1d1d40", "--dash":"#32325e" }
  },
  paskah: {
    emoji: "🐣", deco: "🌷",
    garland: ["🐣","🥚","🌷","🐰","🌼","🥚"], tile: ["🐣","🌷"],
    fall: ["🐣","🥚","🌷"], corners: ["🐰","🐣"], flow: "down", count: 12,
    light: { "--bg":"#fdf7ff", "--pink":"#f06ea9", "--yellow":"#ffe27a", "--mint":"#b9f0d8", "--purple":"#9b7bff", "--blue":"#cdd8ff", "--chip-hover":"#cdd8ff", "--nav-bg":"rgba(253,247,255,0.88)" },
    dark:  { "--bg":"#120d1c", "--pink":"#ff8cc0", "--yellow":"#ffe9a0", "--mint":"#b9f0d8", "--purple":"#b49bff", "--blue":"#c3d0ff", "--chip-hover":"#34274f", "--nav-bg":"rgba(18,13,28,0.85)" }
  },
  buruh: {
    emoji: "🛠️", deco: "💪",
    garland: ["🛠️","⚙️","💪","🔧","☕","🛠️"], tile: ["🛠️","⚙️"],
    fall: ["🛠️","⚙️","💪"], corners: ["🛠️","💪"], flow: "down", count: 10,
    light: { "--bg":"#f3f8ff", "--pink":"#2563eb", "--yellow":"#ffc933", "--mint":"#9ee6d0", "--purple":"#1d4ed8", "--blue":"#c7dbff", "--orange":"#ff922b", "--chip-hover":"#c7dbff", "--nav-bg":"rgba(243,248,255,0.88)" },
    dark:  { "--bg":"#08111f", "--pink":"#60a5fa", "--yellow":"#ffd45c", "--mint":"#8cf0d0", "--purple":"#93b4ff", "--blue":"#b3ccff", "--orange":"#ffb347", "--chip-hover":"#1b3358", "--nav-bg":"rgba(8,17,31,0.85)", "--card":"#0f1b30", "--chip-bg":"#162742", "--dash":"#26416b" }
  }
};

const HOLIDAYS = [
  // ---- Tahun ini dan 2027 (sesuai SKB 3 Menteri) ----
  { name:"Natal",                date:"2026-12-25", yearly:true, theme:"natal",     lead:5, greeting:"Selamat Natal! Semoga ngopinya hangat bareng orang tersayang 🎄" },
  { name:"Tahun Baru",           date:"2027-01-01", yearly:true, theme:"tahunbaru", lead:2, greeting:"Selamat Tahun Baru! Resolusi 2027: makin banyak cafe baru 🎆" },
  { name:"Isra Mikraj",          date:"2027-01-05",              theme:"islami",    lead:1, greeting:"Selamat memperingati Isra Mikraj 🌙" },
  { name:"Tahun Baru Imlek",     date:"2027-02-06",              theme:"imlek",     lead:3, greeting:"Gong Xi Fa Cai! Selamat Tahun Baru Imlek 🧧" },
  { name:"Hari Suci Nyepi",      date:"2027-03-08",              theme:"nyepi",     lead:1, greeting:"Selamat Hari Suci Nyepi 🕯️" },
  { name:"Idulfitri",            date:"2027-03-10", end:"2027-03-11", theme:"islami", lead:4, greeting:"Selamat Idulfitri 1448 H! Mohon maaf lahir dan batin 🌙" },
  { name:"Wafat Yesus Kristus",  date:"2027-03-26",              theme:"paskah",    lead:1, greeting:"Selamat memperingati Wafat Yesus Kristus 🕊️" },
  { name:"Paskah",               date:"2027-03-28",              theme:"paskah",    lead:1, greeting:"Selamat Paskah! 🐣" },
  { name:"Hari Buruh",           date:"2027-05-01", yearly:true, theme:"buruh",     lead:0, greeting:"Selamat Hari Buruh! Semangat terus, para pekerja kopi 🛠️" },
  { name:"Kenaikan Yesus Kristus", date:"2027-05-06",            theme:"paskah",    lead:1, greeting:"Selamat Hari Kenaikan Yesus Kristus 🕊️" },
  { name:"Iduladha",             date:"2027-05-17",              theme:"islami",    lead:3, greeting:"Selamat Iduladha 1448 H! 🕌" },
  { name:"Waisak",               date:"2027-05-20",              theme:"waisak",    lead:2, greeting:"Selamat Hari Raya Waisak 2571 BE 🪷" },
  { name:"Hari Lahir Pancasila", date:"2027-06-01", yearly:true, theme:"merdeka",   lead:0, greeting:"Selamat Hari Lahir Pancasila 🦅" },
  { name:"Tahun Baru Islam",     date:"2027-06-06",              theme:"islami",    lead:1, greeting:"Selamat Tahun Baru Islam 1449 H 🌙" },
  { name:"Maulid Nabi",          date:"2027-08-15",              theme:"islami",    lead:1, greeting:"Selamat memperingati Maulid Nabi Muhammad SAW 🌙" },
  { name:"Kemerdekaan RI",       date:"2027-08-17", yearly:true, theme:"merdeka",   lead:5, greeting:"Dirgahayu Republik Indonesia! Merdeka! 🎉" },
  { name:"Isra Mikraj",          date:"2027-12-26",              theme:"islami",    lead:1, greeting:"Selamat memperingati Isra Mikraj 🌙" }
];

// Tema hari besar nasional. Di hari biasa web memakai tema default; saat hari besar tiba, warna,
// banner ucapan, dan emoji di hero berganti otomatis, lalu kembali normal setelah lewat.
//
// Cara tambah hari besar baru: tambahkan satu baris di HOLIDAYS.
//   name     : nama hari besar
//   date     : "2027-03-10" (tanggal mulai, WIB)
//   end      : "2027-03-11" (opsional, kalau lebih dari 1 hari)
//   yearly   : true kalau tanggalnya tetap tiap tahun (1 Jan, 17 Agu, 25 Des), jadi tidak perlu diisi ulang
//   theme    : salah satu kunci di THEMES
//   pre      : daftar teks sapaan untuk hari sebelum tanggalnya: pre[0] = H-1, pre[1] = H-2, dst (opsional)
//   lead     : berapa hari sebelum tanggalnya tema sudah aktif (default 2)
//   greeting : tulisan di banner
//   preview  : true kalau hari ini yang dipakai ucapannya saat preview ?tema=<kode> (kalau satu tema dipakai beberapa hari)
// Preview tanpa menunggu harinya: buka web dengan ?tema=natal (atau imlek, islami, merdeka, ...). ?tema=off untuk mematikan.
//
// bunting: true = hiasan umbul-umbul merah-putih (dipakai tema Merdeka, tanpa emoji ramai).
// garland = untaian hiasan di bawah navbar (ikut terlihat saat scroll), tile = pola samar di latar seluruh halaman.
// Bendera Indonesia ditulis "🇮🇩" di sini, tapi digambar dengan CSS karena emoji bendera tidak tampil di Windows/Linux.
// Ornamen: fall = emoji yang melayang pelan di latar, corners = hiasan kiri/kanan hero, flow = "down" (jatuh) atau "up" (naik), count = jumlah.
// Tiap tema punya warna untuk mode terang (light) dan gelap (dark); yang tidak diisi tetap pakai warna default.
// Saklar ornamen: partikel melayang, untaian hiasan/umbul-umbul (navbar dan footer), dan hiasan pojok hero dimatikan karena terasa terlalu ramai.
// Ganti ke true kalau ingin dinyalakan lagi.
const HOLIDAY_FX = { particles: false, garland: false, corners: false };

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

// Token "BATIK" = bendera kecil bermotif parang (digambar CSS, menggantikan emoji gulungan benang).
// pattern:"parang" = motif batik parang digambar sebagai pola latar halaman, navbar, tombol, dan banner (dipakai tema Batik).
// Pembuat tema ringkas untuk hari nasional (bukan libur). l = warna mode terang, d = mode gelap.
// l: [bg, pink, yellow, mint, purple, blue]   d: [bg, pink, yellow, mint, purple, blue, card, chip, dash]
function mkTheme(o){
  const [lb, l1, l2, l3, l4, l5] = o.l, [db, d1, d2, d3, d4, d5, dc, dk, dd] = o.d;
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(',');
  return {
    emoji: o.emoji, fall: o.fall, corners: o.corners, garland: o.garland, tile: o.tile, flow: o.flow || "down", count: o.count || 8,
    light: { "--bg":lb, "--pink":l1, "--yellow":l2, "--mint":l3, "--purple":l4, "--blue":l5, "--chip-hover":l5, "--nav-bg":"rgba(" + rgb(lb) + ",0.88)" },
    dark:  { "--bg":db, "--pink":d1, "--yellow":d2, "--mint":d3, "--purple":d4, "--blue":d5, "--chip-hover":dk, "--nav-bg":"rgba(" + rgb(db) + ",0.85)", "--card":dc, "--chip-bg":dk, "--dash":dd }
  };
}

// Tema hari nasional (bukan libur)
THEMES.pers = mkTheme({ emoji:"📰", fall:["📰","✒️"], corners:["📰","✒️"], garland:["📰","✒️","📸","🎙️"], tile:["📰","✒️"], count:6,
  l:["#f4f7fb","#4a90d9","#ffd166","#bee3f8","#2c5282","#cfe3f7"], d:["#0a1119","#63b3ed","#ffe08a","#9fd3f5","#7fb2e5","#a9cdf0","#101b29","#162637","#264260"] });
THEMES.kartini = mkTheme({ emoji:"🌸", fall:["🌸","🌺","🌷"], corners:["🌸","👘"], garland:["🌸","🌺","🌷","🦋"], tile:["🌸","🌺"], count:10,
  l:["#fff5f8","#e0558a","#ffd6a5","#fbcfe8","#9d174d","#fde2ec"], d:["#180a10","#ff7aa8","#ffd9ad","#f9b8d6","#ff8cb5","#ffc2da","#241018","#33161f","#5a2a3d"] });
THEMES.guru = mkTheme({ emoji:"📚", fall:["✏️","📚","🍎"], corners:["📚","🍎"], garland:["✏️","📚","🍎","🔔"], tile:["✏️","📚"], count:8,
  l:["#f3faf5","#4cb27d","#f6d365","#c6f6d5","#276749","#d4efde"], d:["#09130d","#48bb78","#ffe08a","#9ae6b4","#68d391","#b7ebc9","#10211a","#183024","#2a5240"] });
THEMES.anak = mkTheme({ emoji:"🧸", fall:["🎈","🧸","🌈","🎨"], corners:["🎈","🧸"], garland:["🎈","🧸","🌈","🎨","🍭"], tile:["🎈","🧸"], count:12,
  l:["#fffbea","#ff6b9d","#ffd93d","#a8f0d0","#7c6cf0","#bcd8ff"], d:["#12101e","#ff80ad","#ffe066","#8cf0c4","#a597ff","#a9cbff","#1c1830","#272043","#40386b"] });
THEMES.pramuka = mkTheme({ emoji:"⚜️", fall:["⚜️","🏕️","🔥"], corners:["🏕️","⚜️"], garland:["⚜️","🏕️","🔥","🧭"], tile:["⚜️","🏕️"], count:8, flow:"up",
  l:["#fbf6ee","#cc8f4a","#f2c14e","#cde7b0","#5b7f2e","#e8dcc6"], d:["#14100a","#d9a066","#ffd98a","#b6dc92","#9bc464","#d9c9a8","#201a10","#2e2515","#4d3f25"] });
THEMES.batik = mkTheme({ emoji:"BATIK", fall:["BATIK","✨"], corners:["BATIK","🎨"], garland:["BATIK","✨","🎨","🪡"], tile:[], count:6,
  l:["#fbf5ea","#cc8f4a","#e0b252","#ecd9b0","#6b4423","#efe0c3"], d:["#130e08","#d49a5c","#f0cf86","#e8d2a2","#c78f55","#e6d3ac","#1f170e","#2d2214","#4d3b22"] });
THEMES.batik.pattern = "parang";
// Varian tema Islami: Idulfitri pakai ikon masjid, Iduladha pakai ikon sapi (warna sama dengan Islami)
THEMES.idulfitri = Object.assign({}, THEMES.islami, { emoji: "🕌", tile: ["🕌", "⭐"] });
THEMES.iduladha = Object.assign({}, THEMES.islami, { emoji: "🐄", tile: ["🐄", "⭐"] });
// Tema khidmat (tanpa telur/anak ayam) untuk Wafat dan Kenaikan Yesus Kristus; Paskah tetap ceria
THEMES.wafat = mkTheme({ emoji:"🕊️", fall:["🕊️","🌿"], corners:["🕊️","🌿"], garland:["🕊️","🌿"], tile:["🕊️","🌿"], count:5,
  l:["#f6f4fa","#7c6bb0","#e6d8a8","#ddd6f0","#4c3d80","#e6e0f4"], d:["#0e0c16","#a99bdc","#eadfb2","#c9c0ea","#b9acec","#d3cbf0","#161323","#201b33","#383056"] });
THEMES.ibu = mkTheme({ emoji:"💐", fall:["🌷","💐","🌸","💗"], corners:["💐","🌷"], garland:["🌷","💐","🌸","💗"], tile:["🌷","💗"], count:10,
  l:["#fff5f9","#d6457f","#ffd1dc","#f9c6e0","#a21caf","#f5d0fe"], d:["#170a14","#ff7fb0","#ffd1e0","#f5b5da","#e08aef","#f0c0fb","#231020","#33182f","#5a2d52"] });


THEMES.kebangkitan = mkTheme({ emoji:"🔥", fall:["🔥","✨"], corners:["🔥","⭐"], garland:["🔥","⭐","✨","🚩"], tile:["🔥","⭐"], count:8, flow:"up",
  l:["#fff6ef","#e8590c","#ffd43b","#ffd8a8","#b32d00","#ffe3cc"], d:["#170c06","#ff8a4c","#ffe066","#ffc58f","#ff7a3d","#ffd2ad","#241309","#33200f","#5a3a1c"] });
THEMES.kesaktian = mkTheme({ emoji:"🦅", fall:["🦅","⭐"], corners:["🦅","⭐"], garland:["⭐","🦅","⭐","🕯️"], tile:["⭐","🦅"], count:5,
  l:["#f7f5ef","#b9b9b9","#d4a017","#e6dfc8","#7a5c00","#ece6d2"], d:["#0c0c0a","#c9c9c9","#e8bd3c","#d8cfaa","#e0b643","#d6cfb6","#161612","#22221b","#3d3d2e"] });
THEMES.tni = mkTheme({ emoji:"🫡", fall:["⭐","🪖"], corners:["🪖","⭐"], garland:["⭐","🪖","🎖️","⭐"], tile:["⭐","🪖"], count:6,
  l:["#f4f6ee","#8aab45","#e1b12c","#d5e0b5","#33421a","#e2e9cd"], d:["#0c0f08","#9bb25b","#e8c04a","#c3d38f","#a9c070","#cfdcaa","#151a0d","#212a13","#3b4a22"] });
THEMES.sumpah = mkTheme({ emoji:"📜", fall:["📜","✨"], corners:["📜","🔥"], garland:["📜","⭐","🔥","📣"], tile:["📜","⭐"], count:7,
  l:["#f3f6fc","#4a7bf0","#ffd43b","#c7d7fb","#1e3a8a","#dbe6fd"], d:["#080c18","#6b9bff","#ffe066","#a9c3fb","#8fb0ff","#bccdfa","#0f1626","#17213a","#2a3a63"] });
THEMES.pahlawan = mkTheme({ emoji:"🎋", fall:["🎋","🌼","⭐"], corners:["🎋","🫡"], garland:["🌼","🎋","⭐","🌼"], tile:["🎋","🌼"], count:6,
  l:["#f8f4ec","#d9693a","#e9b44c","#e9d8b4","#6e2a10","#efe3c8"], d:["#130d08","#e0825a","#f0c768","#e3cfa2","#d9906c","#e8d6b0","#1f150d","#2e1f13","#4d3522"] });
THEMES.belanegara = mkTheme({ emoji:"🛡️", fall:["🛡️","⭐"], corners:["🛡️","⭐"], garland:["🛡️","⭐","🇮🇩","⭐"], tile:["🛡️","⭐"], count:5,
  l:["#f2f5fa","#4f84c9","#e0b24a","#c9d6ea","#14284a","#dbe4f2"], d:["#070b14","#7da2d6","#ecc468","#a8bddc","#8fb0e3","#c2d1ea","#0e1524","#162139","#2a3a5e"] });

const HOLIDAYS = [
  // ---- Hari nasional (bukan libur), tanggal tetap tiap tahun, hanya aktif di harinya ----
  { name:"Hari Pers Nasional", date:"2027-02-17", yearly:true, theme:"pers", lead:0, greeting:"Selamat Hari Pers Nasional 📰" },
  { name:"Hari Kartini", date:"2027-04-21", yearly:true, theme:"kartini", lead:0, greeting:"Selamat Hari Kartini! Habis gelap terbitlah terang 🌸" },
  { name:"Hari Pendidikan Nasional", date:"2027-05-02", yearly:true, theme:"guru", lead:0, greeting:"Selamat Hari Pendidikan Nasional 📚" },
  { name:"Hari Kebangkitan Nasional", date:"2027-05-20", yearly:true, theme:"kebangkitan", lead:0, greeting:"Selamat Hari Kebangkitan Nasional! Bangkit terus 🔥" },
  { name:"Hari Anak Nasional", date:"2027-07-23", yearly:true, theme:"anak", lead:0, greeting:"Selamat Hari Anak Nasional! 🧸" },
  { name:"Hari Pramuka", date:"2027-08-14", yearly:true, theme:"pramuka", lead:0, greeting:"Selamat Hari Pramuka! Salam Pramuka ⚜️" },
  { name:"Hari Kesaktian Pancasila", date:"2027-10-01", yearly:true, theme:"kesaktian", lead:0, greeting:"Selamat memperingati Hari Kesaktian Pancasila 🦅" },
  { name:"Hari Batik Nasional", date:"2027-10-02", yearly:true, theme:"batik", lead:0, greeting:"Selamat Hari Batik Nasional! 🎨" },
  { name:"Hari TNI", date:"2027-10-05", yearly:true, theme:"tni", lead:0, greeting:"Selamat Hari TNI 🫡" },
  { name:"Hari Sumpah Pemuda", date:"2027-10-28", yearly:true, theme:"sumpah", lead:0, greeting:"Selamat Hari Sumpah Pemuda! Satu nusa, satu bangsa, satu bahasa 🔥" },
  { name:"Hari Pahlawan", date:"2027-11-10", yearly:true, theme:"pahlawan", lead:0, greeting:"Selamat Hari Pahlawan! Terima kasih para pejuang 🫡" },
  { name:"Hari Guru Nasional", preview:true, date:"2027-11-25", yearly:true, theme:"guru", lead:0, greeting:"Selamat Hari Guru Nasional! Terima kasih, Bapak dan Ibu Guru 🍎" },
  { name:"Hari Bela Negara", date:"2027-12-19", yearly:true, theme:"belanegara", lead:0, greeting:"Selamat Hari Bela Negara 🫡" },
  { name:"Hari Ibu", date:"2027-12-22", yearly:true, theme:"ibu", lead:0, greeting:"Selamat Hari Ibu! Jangan lupa ajak ibu ngopi 💐" },
  // ---- Tahun ini dan 2027 (sesuai SKB 3 Menteri) ----
  { name:"Natal",                date:"2026-12-25", yearly:true, theme:"natal",     lead:5, pre:["Malam ini malam Natal! Kopi hangat, kue, dan orang tersayang 🕯️", "Salju gak ada, tapi latte berbusa udah cukup bikin suasana ☃️", "Hadiah udah dibungkus? Atau masih dibungkus sambil ngopi? 🎁", "Lagu Natal mulai diputar di mana-mana, ikut nyanyi sambil nyeruput kopi 🎶", "Pohon Natal mulai dipasang, kopi hangat mulai dicari 🎄"], greeting:"Selamat Natal! Semoga ngopinya hangat bareng orang tersayang 🎄" },
  { name:"Tahun Baru",           date:"2027-01-01", yearly:true, theme:"tahunbaru", lead:2, pre:[["Besok 2027! Daftar resolusi udah ditulis? Cuma kamu dan kopi yang tahu 📝", "Malam ini hitung mundur! Cafe mana yang jadi saksi pergantian tahun kamu? ⏳", "Tinggal hitungan jam, tutup 2026 dengan kopi favorit ☕", "Selamat jalan 2026, terima kasih sudah ngopi bareng kami 🥂", "Malam tahun baru, siapin kembang api dan secangkir kopi 🎇"], ["Cafe mana yang mau jadi saksi hitung mundur kamu tahun ini? ⏳", "2 hari lagi ganti tahun, udah punya rencana ngopi? ✨", "Akhir tahun waktunya reuni, ajak geng ngopi dulu 🎉"]], greeting:["Selamat Tahun Baru! Resolusi 2027: makin banyak cafe baru 🎆", "Happy New Year 2027! Semoga tahun ini makin banyak kopi enak ☕", "Tahun baru, kopi baru, cerita baru. Selamat 2027! 🎉", "Selamat Tahun Baru 2027! Yuk mulai tahun dengan ngopi 🥂", "2027 dimulai! Semoga rezeki lancar dan kopinya makin enak ✨"] },
  { name:"Isra Mikraj",          date:"2027-01-05",              theme:"islami",    lead:1, pre:["Besok Isra Mikraj, malam perjalanan yang agung 🌙"], greeting:"Selamat memperingati Isra Mikraj 🌙" },
  { name:"Tahun Baru Imlek",     date:"2027-02-06",              theme:"imlek",     lead:3, pre:["Malam ini malam Imlek, waktunya kumpul keluarga 🐉", "Siapin angpao, siapin perut, kue keranjang udah menunggu 🧧", "Lampion mulai bergantung, rezeki mulai mengalir 🏮"], greeting:"Gong Xi Fa Cai! Selamat Tahun Baru Imlek 🧧" },
  { name:"Awal Puasa Ramadan",   date:"2027-02-08", end:"2027-02-09", theme:"islami",    lead:1, pre:["Malam ini tarawih pertama! Siapin niat, siapin sahur terbaik 🌙"], greeting:"Marhaban ya Ramadan! Selamat menunaikan ibadah puasa 🌙" },
  { name:"Hari Suci Nyepi",      date:"2027-03-08",              theme:"nyepi",     lead:1, pre:["Besok Nyepi, sehari tanpa bising. Stok kopi udah aman? 🕯️"], greeting:"Selamat Hari Suci Nyepi 🕯️" },
  { name:"Hari Raya Idulfitri",   date:"2027-03-10", end:"2027-03-11", theme:"idulfitri", lead:8, pre:["Malam takbir: gema di mana-mana, hati ikut pulang 🕌", "Kue kering di toples, maaf di hati. Udah siap? 🥠", "Puasa tinggal hitungan hari, semangat tahan lapar sampai garis akhir 💪", "Aroma opor dan ketupat mulai menggoda dari dapur 🍲", "Mudik tinggal sebentar lagi, tiket udah di tangan? 🚗", "Ngabuburit hari ini di cafe mana? Tinggal nunggu azan magrib 🌇", "Sepuluh malam terakhir Ramadan, yuk perbanyak ibadah dan cari lailatulqadar 🌙", "Grup WA mulai rame: 'bukber kapan nih?' Reuni SMA, kantor, atau alumni, cafe ini siap jadi tempat kumpul 🍽️"], greeting:"Selamat Hari Raya Idulfitri 1448 H!\nMohon maaf lahir dan batin 🕌" },
  { name:"Wafat Yesus Kristus",  date:"2027-03-26", preview:true,              theme:"wafat",      lead:1, pre:["Besok Wafat Yesus Kristus, hari untuk hening dan bersyukur 🕊️"], greeting:"Selamat memperingati Wafat Yesus Kristus 🕊️" },
  { name:"Hari Paskah",          date:"2027-03-28",              theme:"paskah",    lead:1, pre:["Besok Paskah! Telur-telur udah disembunyikan, siap berburu? 🥚"], greeting:"Selamat Hari Paskah! 🐣" },
  { name:"Hari Buruh",           date:"2027-05-01", yearly:true, theme:"buruh",     lead:0, greeting:"Selamat Hari Buruh! Semangat terus, para pekerja kopi 🛠️" },
  { name:"Kenaikan Yesus Kristus", date:"2027-05-06",            theme:"wafat",      lead:1, pre:["Besok Kenaikan Yesus Kristus, hari penuh harapan 🕊️"], greeting:"Selamat Hari Kenaikan Yesus Kristus 🕊️" },
  { name:"Hari Raya Iduladha",    date:"2027-05-17",              theme:"iduladha",   lead:3, pre:["Takbir berkumandang malam ini, besok kita berbagi 🌙", "Berbagi itu bikin kenyang hati, bukan cuma perut 🤝", "Hewan kurban mulai berdatangan, semangat berbagi makin terasa 🐄"], greeting:"Selamat Hari Raya Iduladha 1448 H! 🐄" },
  { name:"Waisak",               date:"2027-05-20",              theme:"waisak",    lead:2, pre:["Besok Waisak: tenang, sabar, dan satu cangkir teh hangat 🕯️", "Lilin dan teratai bersiap menyambut Waisak 🪷"], greeting:"Selamat Hari Raya Waisak 2571 BE 🪷" },
  { name:"Hari Lahir Pancasila", date:"2027-06-01", yearly:true, theme:"merdeka",   lead:0, greeting:"Selamat Hari Lahir Pancasila 🦅" },
  { name:"Tahun Baru Islam",     date:"2027-06-06",              theme:"islami",    lead:1, pre:["Besok 1 Muharram, lembaran baru sudah dibuka 🌙"], greeting:"Selamat Tahun Baru Islam 1449 H 🌙" },
  { name:"Maulid Nabi",          date:"2027-08-15", preview:true,              theme:"islami",    lead:1, pre:["Besok Maulid Nabi, saatnya meneladani akhlak mulia 🌙"], greeting:"Selamat memperingati Maulid Nabi Muhammad SAW 🌙" },
  { name:"Kemerdekaan RI",       date:"2027-08-17", yearly:true, preview:true, theme:"merdeka",   lead:5, pre:["Besok 17 Agustus! Merdeka itu dirayakan, kopi tetap diseduh 🎉", "Bendera udah berkibar di depan rumah? Tinggal 2 hari lagi 🚩", "Latihan baris-berbaris di mana-mana, semangat 17-an terasa 🎺", "Panjat pinang, balap karung, tarik tambang: kamu ikut lomba apa? 🏁", "Gapura udah dicat merah putih, kampung mulai ramai 🚩"], greeting:"Dirgahayu Republik Indonesia! Merdeka! 🎉" },
  { name:"Isra Mikraj",          date:"2027-12-26",              theme:"islami",    lead:1, pre:["Besok Isra Mikraj, malam perjalanan yang agung 🌙"], greeting:"Selamat memperingati Isra Mikraj 🌙" }
];

/**
 * CafeHopping — Data Cafe Pekanbaru & Riau
 * Area mengikuti Perda Kota Pekanbaru No. 2/2020.
 * "Belum Dicek" = alamat belum cukup jelas untuk menentukan area.
 */

// 3 cafe berlabel "Promote" di urutan atas. Ganti angkanya dengan id cafe, urut dari kiri.
// Label "New" otomatis ke cafe dengan id paling besar (yang terakhir ditambahkan).
// Deskripsi di popup disusun otomatis. Mau tulis sendiri? Tambahkan desc:"..." di data cafenya.
const PROMOTE_IDS = [167, 20, 75];

// Cafe Partner: diperlakukan seperti Promote (selalu di atas, ada deskripsi dan tombol social),
// tapi urutannya di bawah Promote. Isi dengan id cafe, urut dari kiri.
const PARTNER_IDS = [5, 42];

// Cafe Certified: hanya mendapat label "Certified", posisinya tetap diacak seperti cafe lain.
const CERTIFIED_IDS = [166];

// Social media cafe Promote. Isi username tanpa @ (WhatsApp pakai nomor 62812xxxx).
// Kosongkan "" kalau tidak ada, tombolnya otomatis tidak muncul.
// warn  : peringatan opsional yang tampil di popup cafe (contoh: "Limited dine-in time")
// always: true = tombol sosial tetap tampil walau cafe tidak berlabel New/Promote/Partner
const SOCIALS = {
  167: { instagram: "beanthere.id", tiktok: "", whatsapp: "" }, // Bean There All Day (Promote)
  21: { instagram: "tetracoffee_", tiktok: "", whatsapp: "" }, // Tetra Coffee & Eatery (tidak lagi Promote)
  20: { instagram: "ambercoffeeroasters", tiktok: "", whatsapp: "" }, // Amber Coffee
  5:  { instagram: "calebsdough", tiktok: "", whatsapp: "" }, // Caleb's Boulangerie & Eatery (Partner)
  42: { instagram: "kopipao", tiktok: "", whatsapp: "" }, // Kopi Pao (Partner)
  75: { instagram: "_30something.id", tiktok: "", whatsapp: "" }, // 30Something Coffee (Promote)
  170: { instagram: "symphonycoffee.id", tiktok: "", whatsapp: "", always: true } // Symphony Coffee bar 2 (selalu tampil, walau tidak New)
};

const CAFES = [
  { id:1, name:"One Refinery Coffee Shop", area:"Delima", rating:4.6, price:"Rp15k–35k", vibes:["Aesthetic","Nongkrong","Cozy"], emoji:"☕", c1:"#FFD93D", c2:"#FFA94D", open:8, close:22, menu:"Nasi Goreng, Pisang Goreng Coklat Keju, aneka kopi & non-kopi" },
  { id:2, name:"Espaco Coffee and Eatery", area:"Sukajadi", rating:4.6, price:"Rp18k–40k", vibes:["Aesthetic","Nongkrong","Cozy"], emoji:"🍽️", c1:"#A78BFA", c2:"#7C3AED", open:8, close:23, menu:"Tongseng Ayam, Nasi Goreng Kari, Spaghetti Aglio Olio" },
  { id:3, name:"Memory Coffee", area:"Sukajadi", rating:4.8, price:"Rp16k–38k", vibes:["Aesthetic","WFC Friendly","Nongkrong"], emoji:"🧠", c1:"#FF5D8F", c2:"#F43F5E", open:8, close:22, menu:"Chicken Sambal Matah, Choco Banana, Donut, Nasi Goreng" },
  { id:4, name:"Samara Coffee & Space", area:"Binawidya", rating:4.7, price:"Rp18k–40k", vibes:["WFC Friendly","Aesthetic","Cozy","24 Jam"], emoji:"🪴", c1:"#6EE7B7", c2:"#34D399", open:0, close:24, menu:"Butterscotch, Americano, Matcha Latte, Nasi Lada Hitam" },
  { id:5, name:"Caleb's Boulangerie & Eatery", area:"Payung Sekaki", rating:4.7, price:"Rp20k–45k", vibes:["Aesthetic","Cozy","Outdoor"], emoji:"🥐", c1:"#FDE68A", c2:"#F59E0B", open:8, close:22, menu:"Teice Baked, Paint Aux, Cromboloni, aneka pastry" },
  { id:6, name:"Riversip Coffee", area:"Rumbai", rating:4.6, price:"Rp18k–38k", vibes:["Outdoor","Aesthetic","Sunset View"], emoji:"🌅", c1:"#93C5FD", c2:"#60A5FA", open:7, close:23, menu:"Matcha Latte, Espresso, Latte, Cappuccino" },
  { id:7, name:"Menes Coffee & Eatery", area:"Sukajadi", rating:4.5, price:"Rp25k–55k", vibes:["Cozy","Nongkrong","Family","Outdoor"], emoji:"🍰", c1:"#FBCFE8", c2:"#EC4899", open:9, close:3, menu:"Kopi, Cheesecake, Chicken Wings, Menu Makanan" },
  { id:8, name:"Picotine", area:"Sail", rating:4.2, price:"Rp20k–45k", vibes:["Aesthetic","Nongkrong","Live Music"], emoji:"🎸", c1:"#DDD6FE", c2:"#7C3AED", open:8, close:23, menu:"Kopi, Matcha Latte, Peanut Butter Coffee, Makanan Berat" },
  { id:9, name:"di.EL Coffee & Space", area:"Marpoyan Damai", rating:4.5, price:"Rp22k–38k", vibes:["WFC Friendly","Cozy","Nongkrong"], emoji:"💻", c1:"#C4B5FD", c2:"#8B5CF6", open:9, close:23, menu:"Kopi di Signature, Rice Bowl" },
  { id:10, name:"Bray Kopitiam", area:"Kampung Melayu", rating:4.5, price:"Rp7k–25k", vibes:["Budget Friendly","Late Night","Nongkrong","24 Jam"], emoji:"🌙", c1:"#67E8F9", c2:"#06B6D4", open:0, close:24, menu:"Menu kopitiam modern, tenant makanan" },
  { id:11, name:"Melodi Memori", area:"Binawidya", rating:4.6, price:"Rp15k–35k", vibes:["Aesthetic","Cozy","WFC Friendly"], emoji:"🎶", c1:"#FDBA74", c2:"#FB923C", open:7, close:22, menu:"Cappuccino, Latte, Americano, matcha, pastry" },
  { id:12, name:"Norma Cafe", area:"Binawidya", rating:4.5, price:"Rp35k–90k", vibes:["Aesthetic","WFC Friendly","Cozy"], emoji:"🍚", c1:"#BEF264", c2:"#84CC16", open:9, close:22, menu:"Rice Chicken Black Pepper, aneka kopi & camilan" },
  { id:13, name:"Tanama Coffee & Space", area:"Bukit Raya", rating:4.7, price:"Rp18k–40k", vibes:["WFC Friendly","Outdoor","Cozy"], emoji:"🌱", c1:"#6EE7B7", c2:"#10B981", open:9, close:24, menu:"Matcha Latte, Nasi Goreng Tanama, Rice Chicken Butter" },
  { id:14, name:"Pairing Coffee", area:"Sail", rating:4.5, price:"Rp20k–42k", vibes:["Cozy","Nongkrong","WFC Friendly"], emoji:"🔗", c1:"#FF5D8F", c2:"#E11D48", open:9, close:23, menu:"Sea Salt Latte, Ice Americano, Churros" },
  { id:15, name:"Local Dealer Cafe", area:"Sukajadi", rating:4.7, price:"Rp25k–40k", vibes:["Cozy","WFC Friendly","Aesthetic"], emoji:"🍜", c1:"#FCA5A5", c2:"#EF4444", open:8, close:23, menu:"Bakmi Spicy Noodle, Beef Rice, Hainan Chicken Rice" },
  { id:16, name:"Kedai Terang Bintang", area:"Rumbai", rating:4.6, price:"Rp12k–25k", vibes:["Aesthetic","WFC Friendly","Cozy"], emoji:"⭐", c1:"#FDE68A", c2:"#F59E0B", open:8, close:22, menu:"Nasi Ayam Geprek Jogja, Nasi Goreng Kecombrang" },
  { id:17, name:"Aqira Space", area:"Sail", rating:4.7, price:"Rp20k–45k", vibes:["Aesthetic","Outdoor","City Light","WFC Friendly"], emoji:"🏙️", c1:"#A5B4FC", c2:"#6366F1", open:8, close:24, menu:"Soto Medan, Chicken Mattah Rice Bowl, Pistachio Latte" },
  { id:18, name:"Monocsky", area:"Lembah Sari", rating:4.6, price:"Rp18k–60k", vibes:["Rooftop","Sunset View","Outdoor","Aesthetic"], emoji:"🌆", c1:"#CBD5E1", c2:"#64748B", open:10, close:23, menu:"Monochrome Milk Coffee, Beef Steak" },
  { id:19, name:"RushBrew Coffee", area:"Sekip", rating:4.5, price:"Rp15k–35k", vibes:["Late Night","Drive Thru","WFC Friendly","24 Jam"], emoji:"🚗", c1:"#67E8F9", c2:"#06B6D4", open:0, close:24, menu:"Slushy Coffee, Prasmanan" },
  { id:20, name:"Amber Coffee", area:"Payung Sekaki", rating:4.6, price:"Rp18k–35k", vibes:["Cozy","WFC Friendly","Nongkrong"], emoji:"🟠", c1:"#FDBA74", c2:"#FB923C", open:10, close:17, menu:"Latte Art, Matcha Dingin, snack ringan" },
  { id:21, name:"Tetra Coffee & Eatery", area:"Labuh Baru", rating:4.7, price:"Rp20k–45k", vibes:["Cozy","WFC Friendly","Late Night","24 Jam"], emoji:"🍛", c1:"#86EFAC", c2:"#22C55E", open:0, close:24, menu:"Fish Piccata, Japanese Curry Katsu, Churros" },
  { id:22, name:"Tanakala Coffee", area:"Wonorejo", rating:4.6, price:"Rp18k–40k", vibes:["WFC Friendly","Cozy","Outdoor","24 Jam"], emoji:"🌿", c1:"#BEF264", c2:"#84CC16", open:0, close:24, menu:"Kopi Susu, Manual Brew, Kentang Goreng" },
  { id:23, name:"Flings Kopitiam", area:"Binawidya", rating:4.5, price:"Rp10k–25k", vibes:["Budget Friendly","Cozy","Nongkrong"], emoji:"🥢", c1:"#FBCFE8", c2:"#EC4899", open:8, close:22, menu:"Kwetiau Kopitiam, Pisan Santan, Badak Soda" },
  { id:24, name:"Brader Kopi Tiam", area:"Tenayan Raya", rating:4.5, price:"Rp8k–25k", vibes:["Budget Friendly","Cozy","Nongkrong"], emoji:"☕", c1:"#FCD34D", c2:"#D97706", open:6, close:22, menu:"Kopi, Sarapan, Camilan, Makanan Berat" },
  { id:25, name:"Lacof Coffee", area:"Rumbai", rating:4.6, price:"Rp15k–30k", vibes:["Outdoor","Campus","Cozy"], emoji:"🏞️", c1:"#93C5FD", c2:"#3B82F6", open:8, close:21, menu:"Kopi, Non-Kopi, camilan; view taman & danau" },
  { id:26, name:"Co FFIE Alir", area:"Senapelan", rating:4.7, price:"Rp18k–40k", vibes:["River View","Outdoor","Aesthetic"], emoji:"🎣", c1:"#67E8F9", c2:"#0891B2", open:11, close:23, menu:"Kopi, Mocktail, camilan; spot mancing" },
  { id:27, name:"Kopi Bono", area:"Sudirman", rating:4.5, price:"Rp12k–30k", vibes:["Late Night","Nongkrong","WFC Friendly","24 Jam"], emoji:"🌙", c1:"#C4B5FD", c2:"#8B5CF6", open:0, close:24, menu:"Kopi, Non-Kopi, snack" },
  { id:28, name:"Atagata Cafe and Eatery", area:"Sukajadi", rating:4.5, price:"Rp15k–35k", vibes:["Cozy","Nongkrong","Traditional","24 Jam"], emoji:"🏠", c1:"#FDE68A", c2:"#B45309", open:0, close:24, menu:"Nuansa Aceh, Kopi, Makanan Berat" },
  { id:29, name:"Sanama+ Coffee and Space", area:"Marpoyan Damai", rating:4.6, price:"Rp18k–38k", vibes:["WFC Friendly","Aesthetic","Nongkrong","24 Jam"], emoji:"➕", c1:"#6EE7B7", c2:"#10B981", open:0, close:24, menu:"Kopi, Non-Kopi, Rice Bowl" },
  { id:30, name:"Bhadrika", area:"Sukajadi", rating:4.6, price:"Rp15k–35k", vibes:["Cozy","WFC Friendly","Late Night","24 Jam"], emoji:"🏔️", c1:"#C4B5FD", c2:"#7C3AED", open:0, close:24, menu:"Kopi, Manual Brew, snack" },
  { id:31, name:"Satu Tuju", area:"Sail", rating:4.4, price:"Rp12k–30k", vibes:["Budget Friendly","Nongkrong","Late Night","24 Jam"], emoji:"🎯", c1:"#FCA5A5", c2:"#DC2626", open:0, close:24, menu:"Kopi, Teh, Makanan Pendukung" },
  { id:32, name:"Cemara Osteria", area:"Sail", rating:4.7, price:"Rp30k–100k", vibes:["Italian","Fine Dining","Aesthetic"], emoji:"🍝", c1:"#FDE68A", c2:"#B45309", open:11, close:23, menu:"Pasta, Steak, Wine, Dessert" },
  { id:33, name:"Ertha Haus Marpoyan", area:"Marpoyan", rating:4.6, price:"Rp20k–50k", vibes:["Aesthetic","Outdoor","Nongkrong","24 Jam"], emoji:"🏡", c1:"#86EFAC", c2:"#22C55E", open:0, close:24, menu:"Kopi, Non-Kopi, Rice Bowl, spot foto (buka 24 jam)" },
  { id:34, name:"September Cafe", area:"Tangkerang Selatan", rating:4.6, price:"Rp20k–45k", vibes:["Vintage","Aesthetic","Cozy"], emoji:"📻", c1:"#FBCFE8", c2:"#BE185D", open:10, close:22, menu:"Kopi Klasik, Pastry, Comfort Food" },
  { id:35, name:"Sasa Brasserie", area:"Bukit Raya", rating:4.5, price:"Rp25k–60k", vibes:["Modern","City Light","Semi-Indoor"], emoji:"🌃", c1:"#A5B4FC", c2:"#4338CA", open:10, close:24, menu:"Western, Kopi, Mocktail, City Light View" },
  { id:36, name:"Sky Garden Lounge & Resto", area:"Pekanbaru Kota", rating:4.7, price:"Rp30k–80k", vibes:["Rooftop","City View","Romantic"], emoji:"🌌", c1:"#C4B5FD", c2:"#6D28D9", open:11, close:23, menu:"Kopi Signature, Mocktail, Skyline View" },
  { id:37, name:"More Than Miles (MTM)", area:"Payung Sekaki", rating:4.8, price:"Rp20k–45k", vibes:["Roastery","WFC Friendly","Cozy"], emoji:"🏆", c1:"#FDE68A", c2:"#D97706", open:9, close:21, menu:"Manual Brew, Single Origin, Pastry" },
  { id:38, name:"R2ar Cafe & Pool", area:"Bukit Raya", rating:5.0, price:"Rp15k–40k", vibes:["Hidden Gem","Aesthetic","WFC Friendly","Nongkrong"], emoji:"🎱", c1:"#C4B5FD", c2:"#5B21B6", open:9, close:23, menu:"Cheesecake, Smoothies, Kopi, Makanan, Billiard", placeId:"ChIJS3wSNg-t1TERFzrpPrw4fag" },
  { id:39, name:"Antitesa Coffee & Library", area:"Marpoyan Damai", rating:4.4, price:"Rp15k–35k", vibes:["Cozy","WFC Friendly","Nongkrong"], emoji:"📚", c1:"#E9D5FF", c2:"#9333EA", open:8, close:23, menu:"Kopi, Antitesa Coffee, Matcha, Cookies, Makanan" },
  { id:40, name:"Sky Park Cafe & Bar", area:"Pekanbaru Kota", rating:4.4, price:"Rp25k–70k", vibes:["Rooftop","City View","Romantic"], emoji:"🌃", c1:"#A5B4FC", c2:"#4338CA", open:15, close:23, menu:"Kopi, Sop Buntut, Makanan Berat, Snack" },
  { id:41, name:"Peronema Coffee Space", area:"Bukit Raya", rating:4.8, price:"Rp15k–35k", vibes:["Cozy","Nongkrong"], emoji:"🥟", c1:"#A7F3D0", c2:"#059669", open:14, close:23, menu:"Kopi, Mocktail, Dimsum" },
  { id:42, name:"Kopi Pao", area:"Payung Sekaki", rating:4.3, price:"Rp20k–45k", vibes:["Traditional","Nongkrong","Family","Semi Outdoor"], emoji:"🥟", c1:"#FED7AA", c2:"#EA580C", open:7, close:22, menu:"Kopi, Roti Bakar, Kari, Makanan Berat" },
  { id:43, name:"Semesta Coffee & Space 715", area:"Sail", rating:4.9, price:"Rp15k–40k", vibes:["Hidden Gem","Aesthetic","WFC Friendly","Rooftop"], emoji:"🌌", c1:"#C7D2FE", c2:"#3730A3", open:9, close:23, menu:"Kopi, Pizza, Makanan, Minuman", placeId:"ChIJuQGiJJuv1TERIQ-ZEi7lIJY" },
  { id:44, name:"RAKKEN Coffee", area:"Simpang Baru", rating:4.7, price:"Rp20k–45k", vibes:["Japanese","Aesthetic","Community"], emoji:"🗾", c1:"#FCA5A5", c2:"#B91C1C", open:9, close:23, menu:"RAKKEN House Blend, Japanese-Inspired Coffee" },
  { id:45, name:"Laksamana Muda Coffee & Live Space", area:"Payung Sekaki", rating:4.6, price:"Rp20k–45k", vibes:["Live Music","Cozy","Family"], emoji:"🎤", c1:"#FDBA74", c2:"#C2410C", open:10, close:24, menu:"Kopi, Makanan, Live Band & DJ" },
  { id:46, name:"Pillar Coffee", area:"Sukajadi", rating:4.5, price:"Rp18k–40k", vibes:["Live Music","Nongkrong","24 Jam"], emoji:"🕛", c1:"#67E8F9", c2:"#0E7490", open:0, close:24, menu:"Kopi, Makanan, Live Music, Promo Malam" },
  { id:47, name:"Noa Life Spot", area:"Arifin Ahmad", rating:4.5, price:"Rp20k–45k", vibes:["Live Music","Airport View","Outdoor"], emoji:"✈️", c1:"#93C5FD", c2:"#2563EB", open:10, close:24, menu:"Kopi, Makanan, Live Music Batak Jumat" },
  { id:48, name:"Re Caffe Platinum", area:"Pekanbaru Kota", rating:4.6, price:"Rp25k–55k", vibes:["Live Music","Elegant","Night"], emoji:"🎸", c1:"#C4B5FD", c2:"#5B21B6", open:7, close:24, menu:"Kopi, Makanan, Sound System Terbaik" },
  { id:49, name:"Setia Kawan Kopi Kita Sama", area:"Rumbai", rating:4.4, price:"Rp15k–30k", vibes:["Live Music","Karaoke","Budget Friendly"], emoji:"🎤", c1:"#FDE68A", c2:"#A16207", open:10, close:22, menu:"Kopi, Makanan, Karaoke & Live Music" },
  { id:50, name:"SARVENA CAFE", area:"Marpoyan Damai", rating:4.4, price:"Rp15k–40k", vibes:["Aesthetic","Cozy","Nongkrong"], emoji:"☕", c1:"#99F6E4", c2:"#0F766E", open:8, close:24, menu:"Kopi Signature, Charcoal Latte, French Fries, Makanan" },
  { id:51, name:"Selatan House", area:"Marpoyan Damai", rating:4.7, price:"Rp15k–35k", vibes:["Hidden Gem","Cozy","Aesthetic","24 Jam"], emoji:"🏚️", c1:"#86EFAC", c2:"#166534", open:0, close:24, menu:"Nasi Goreng Katsu, Mie Goreng, Lychee Tea, Kopi" },
  { id:52, name:"RCRD Coffee", area:"Sail", rating:4.5, price:"Rp15k–45k", vibes:["Sunset View","Semi Outdoor","Aesthetic"], emoji:"🌇", c1:"#FDBA74", c2:"#EA580C", open:11, close:23, menu:"Espresso, Himalaya, Chicken Creamy Mushroom" },
  { id:53, name:"ANGETIN", area:"Arifin Ahmad", rating:4.5, price:"Rp15k–30k", vibes:["Healthy","Unique","Cozy"], emoji:"🌿", c1:"#BEF264", c2:"#4D7C0F", open:8, close:23, menu:"Jamu Modern, Gula Stevia" },
  { id:54, name:"Senusa Pekanbaru", area:"Binawidya", rating:4.6, price:"Rp18k–40k", vibes:["Aesthetic","Cozy","24 Jam"], emoji:"🪴", c1:"#6EE7B7", c2:"#047857", open:0, close:24, menu:"Kopi, Non-Kopi, Banyak Tanaman & Kursi Aesthetic" },
  { id:55, name:"Kedai Kopi Indah Ria", area:"Senapelan", rating:4.5, price:"Rp10k–25k", vibes:["Budget Friendly","Traditional","Cozy"], emoji:"☕", c1:"#FCD34D", c2:"#B45309", open:5, close:11, menu:"Kopi, Sarapan, Makanan Berat" },
  { id:56, name:"Er Coffee", area:"Arifin Ahmad", rating:4.6, price:"Rp10k–30k", vibes:["Coffee Lover","Manual Brew","Cozy"], emoji:"☕", c1:"#FDE68A", c2:"#D97706", open:9, close:24, menu:"Robusta, Arabika, Liberika, Manual Brew, Mi Aceh" },
  { id:57, name:"Chogan Food Station", area:"Binawidya", rating:4.4, price:"Rp15k–35k", vibes:["Food","Cozy","Nongkrong"], emoji:"🍽️", c1:"#FCA5A5", c2:"#DC2626", open:10, close:22, menu:"Aneka makanan & minuman" },
  { id:58, name:"GRENMA COFFEE", area:"Sail", rating:4.5, price:"Rp12k–30k", vibes:["Cozy","WFC Friendly","Aesthetic"], emoji:"☕", c1:"#C4B5FD", c2:"#7C3AED", open:11, close:23, menu:"Kopi, Non-Kopi, Snack" },
  { id:59, name:"The Ubuds Cafe", area:"Bukit Raya", rating:4.5, price:"Rp15k–35k", vibes:["Balinese","Aesthetic","Cozy"], emoji:"🌴", c1:"#86EFAC", c2:"#15803D", open:10, close:19, menu:"Kopi, Makanan, Dessert" },
  { id:60, name:"Rumah Flamboyan", area:"Bukit Raya", rating:4.5, price:"Rp15k–35k", vibes:["Cozy","Outdoor","Family"], emoji:"🌺", c1:"#FBCFE8", c2:"#BE185D", open:8, close:23, menu:"Kopi, Makanan, Snack" },
  { id:61, name:"Gaia Osteria", area:"Lima Puluh", rating:4.4, price:"Rp25k–60k", vibes:["Cozy","Aesthetic","Family","Nongkrong"], emoji:"🍕", c1:"#BBF7D0", c2:"#15803D", open:8, close:22, menu:"Pizza, Pasta, Kopi, Mocktail", placeId:"ChIJE42_l-Wt1TERV3akAo65Bfs" },
  { id:62, name:"Coffeetoo", area:"Lima Puluh", rating:4.4, price:"Rp15k–35k", vibes:["Asian","Cozy","Nongkrong"], emoji:"🍜", c1:"#FCA5A5", c2:"#B91C1C", open:7, close:17, menu:"Asian cuisine, Kopi" },
  { id:63, name:"Chinoss Coffeespace", area:"Lima Puluh", rating:4.5, price:"Rp15k–35k", vibes:["Aesthetic","WFC Friendly","Cozy"], emoji:"🪴", c1:"#6EE7B7", c2:"#10B981", open:8, close:22, menu:"Kopi, Non-Kopi, Snack" },
  { id:64, name:"Teras Kopi Sumatera", area:"Pekanbaru Kota", rating:4.5, price:"Rp12k–30k", vibes:["Traditional","Cozy","Budget Friendly"], emoji:"☕", c1:"#FDE68A", c2:"#B45309", open:8, close:23, menu:"Kopi Sumatera, Makanan Khas" },
  { id:65, name:"Kopi Singgah Pekanbaru", area:"Kulim", rating:4.4, price:"Rp10k–25k", vibes:["Budget Friendly","Nongkrong","Cozy"], emoji:"☕", c1:"#FCD34D", c2:"#D97706", open:8, close:17, menu:"Kopi, Non-Kopi, Snack" },
  { id:66, name:"Erber Coffee Nodal", area:"Lima Puluh", rating:4.5, price:"Rp15k–35k", vibes:["Cozy","WFC Friendly","Aesthetic"], emoji:"☕", c1:"#A5B4FC", c2:"#4F46E5", open:8, close:22, menu:"Kopi, Manual Brew, Pastry" },
  { id:67, name:"Atlas Coffee & Bike", area:"Pekanbaru Kota", rating:4.6, price:"Rp18k–40k", vibes:["Bike Theme","Aesthetic","Nongkrong"], emoji:"🚲", c1:"#CBD5E1", c2:"#475569", open:8, close:22, menu:"Kopi, Makanan, Bike Community" },
  { id:68, name:"KEDAI YONG SUNGOT", area:"Bukit Raya", rating:5.0, price:"Rp10k–25k", vibes:["Nongkrong","Budget Friendly","Cozy"], emoji:"🍵", c1:"#D9F99D", c2:"#4D7C0F", open:16, close:23, menu:"Lemongrass Tea, Kopi, Snack", placeId:"ChIJ7XXTLVmv1TERqlaO7BYNrIY" },
  { id:69, name:"Kaloka Coffee", area:"Bukit Raya", rating:4.5, price:"Rp15k–35k", vibes:["Aesthetic","Cozy","WFC Friendly"], emoji:"☕", c1:"#86EFAC", c2:"#22C55E", open:10, close:23, menu:"Kopi, Manual Brew, Snack" },
  { id:70, name:"Bandar Kupie Aceh", area:"Senapelan", rating:4.5, price:"Rp10k–25k", vibes:["Aceh Style","Traditional","Budget Friendly","24 Jam"], emoji:"☕", c1:"#FDE68A", c2:"#D97706", open:0, close:24, menu:"Kopi Aceh, Mie Aceh, Roti Canai" },
  { id:71, name:"Bruv Coffee", area:"Rumbai", rating:5.0, price:"Rp15k–25k", vibes:["Budget Friendly","Nongkrong"], emoji:"🧈", c1:"#FEF08A", c2:"#CA8A04", open:9, close:23, menu:"Butterbruv, Aren Coffee Bruv" },
  { id:72, name:"Pren & Sky Bar", area:"Bukit Raya", rating:4.3, price:"Rp15k–35k", vibes:["Outdoor","Cozy","Nongkrong","Late Night"], emoji:"☁️", c1:"#BAE6FD", c2:"#0369A1", open:11, close:24, menu:"Kopi, Minuman Unik, Mie Rebus, Nugget", placeId:"ChIJC37fWACv1TERuR1znEILLXs" },
  { id:73, name:"Sangur Cafe", area:"Lima Puluh", rating:4.4, price:"Rp25k–60k", vibes:["Cozy","Family","Nongkrong","Outdoor"], emoji:"🍽️", c1:"#FED7AA", c2:"#C2410C", open:7, close:22, menu:"Kopi Alpukat, Bubur Ketan Hitam, Nasi Goreng, Ayam Bakar", placeId:"ChIJbSEMKACt1TEReDop9wd7DK8" },
  { id:74, name:"Rumah Tani Coffee & Brewing", area:"Bukit Raya", rating:4.8, price:"Rp15k–35k", vibes:["Cozy","Nongkrong","Romantic"], emoji:"🌾", c1:"#D9F99D", c2:"#65A30D", open:7, close:23, menu:"Kopi, Manual Brew, Pistachio Coffee, French Fries" },
  { id:75, name:"30Something Coffee", area:"Sukajadi", rating:4.7, price:"Rp15k–35k", vibes:["Aesthetic","Cozy","Instagramable","WFC Friendly"], emoji:"🍂", c1:"#FDBA74", c2:"#C2410C", open:8, close:23, menu:"Kopi, Dirty Latte, Pasta, Mont Blanc" },
  { id:76, name:"Lilac Cafe and Pastry", area:"Sail", rating:3.8, price:"Rp25k–60k", vibes:["Cozy","Aesthetic","WFC Friendly","Nongkrong"], emoji:"🍰", c1:"#E9D5FF", c2:"#7E22CE", open:10, close:23, menu:"Slice Cake, Pastry, Kopi, Makanan", placeId:"ChIJK0XtQ5Gt1TERhWJlQR29sQ8" },
  { id:77, name:"Balata", area:"Sail", rating:3.5, price:"Rp25k–60k", vibes:["Aesthetic","Instagramable","Semi Outdoor","Nongkrong"], emoji:"🌿", c1:"#BBF7D0", c2:"#16A34A", open:8, close:23, menu:"Gyudon Mayo, Nasi Goreng Kebuli, Chicken Cheese Buldak, Lychee Tea", placeId:"ChIJU-2ppeqv1TERa5aEFZnUIPc" },
  { id:78, name:"Daily Coffee and Tea", area:"Binawidya", rating:4.4, price:"Rp10k–25k", vibes:["Budget Friendly","Daily","Cozy"], emoji:"☕", c1:"#A5B4FC", c2:"#4338CA", open:16, close:22, menu:"Kopi, Teh, Snack" },
  { id:79, name:"The Little Corner", area:"Payung Sekaki", rating:4.9, price:"Rp26k–75k", vibes:["Cozy","Aesthetic","Nongkrong"], emoji:"🍵", c1:"#FBCFE8", c2:"#BE185D", open:10, close:21, menu:"Dirty Latte, Sea Salt Matcha Latte, Tiramisu, Comfort Food", warn:"Limited dine-in time", placeId:"ChIJx8nqCwCr1TERAvInZmIej-w" },
  { id:80, name:"Bara Mera Coffee & Eatery", area:"Marpoyan Damai", rating:4.3, price:"Rp15k–40k", vibes:["Nongkrong","Family","WFC Friendly"], emoji:"🔥", c1:"#FECACA", c2:"#DC2626", open:9, close:2, menu:"Kopi, Burger, Chicken Katsu Curry, Soto" },
  { id:81, name:"Karambia Cafe & Hangout", area:"Sail", rating:4.6, price:"Rp20k–40k", vibes:["Semi Outdoor","Aesthetic","Night View"], emoji:"🥥", c1:"#86EFAC", c2:"#15803D", open:9, close:24, menu:"Mi Goreng, Nasi Goreng dalam tempurung, Kopi" },
  { id:82, name:"Kopitiam Sameja", area:"Tuah Karya", rating:4.6, price:"Rp15k–35k", vibes:["Kopitiam","Community","Cozy"], emoji:"☕", c1:"#FDE68A", c2:"#D97706", open:7, close:22, menu:"Kopi, Roti Bakar, Makanan Berat" },
  { id:83, name:"DEU Coffee & Eatery", area:"Bukit Raya", rating:4.5, price:"Rp20k–50k", vibes:["24 Jam","Cozy","Nongkrong","Family"], emoji:"🌙", c1:"#BAE6FD", c2:"#0284C7", open:0, close:24, menu:"Kopi, Dirty Latte, Pastry, Nasi Campur, Kwetiau Goreng" },
  { id:84, name:"Ruang Bersua", area:"Marpoyan Damai", rating:4.5, price:"Rp15k–35k", vibes:["Community","Family","Cozy"], emoji:"🤝", c1:"#6EE7B7", c2:"#10B981", open:9, close:22, menu:"Kopi, Makanan, Ruang Meeting, PS4" },
  { id:85, name:"Humi Coffee Eatery", area:"Delima", rating:4.6, price:"Rp18k–40k", vibes:["Aesthetic","WFC Friendly","Cozy"], emoji:"☕", c1:"#A5B4FC", c2:"#6366F1", open:8, close:23, menu:"Kopi, Eatery, Rice Bowl" },
  { id:86, name:"NOOK COFFEE & EATERY", area:"Pekanbaru Kota", rating:4.9, price:"Rp20k–45k", vibes:["Aesthetic","Cozy","WFC Friendly"], emoji:"🌿", c1:"#86EFAC", c2:"#22C55E", open:8, close:22, menu:"Kopi, Eatery, Brunch" },
  { id:87, name:"Ruang Setara", area:"Sail", rating:4.7, price:"Rp15k–35k", vibes:["Inclusive","Unique","Cozy"], emoji:"🤟", c1:"#FBCFE8", c2:"#EC4899", open:8, close:20, menu:"Kopi, Non-Kopi, sign language friendly" },
  { id:88, name:"Fore Coffee", area:"Marpoyan Damai", rating:4.6, price:"Rp20k–40k", vibes:["Modern","Aesthetic","WFC Friendly"], emoji:"☕", c1:"#FDE68A", c2:"#B45309", open:7, close:23, menu:"Iced Pandan Latte, Kopi Susu, Croissant" },
  { id:89, name:"Kopkit", area:"Binawidya", rating:4.1, price:"Rp15k–35k", vibes:["24 Jam","WFC Friendly","Cozy","Nongkrong"], emoji:"☕", c1:"#FDE68A", c2:"#B45309", open:0, close:24, menu:"Kopi, Makanan, Minuman", placeId:"ChIJuah5egCp1TERpubydlZ0Xdo" },
  { id:92, name:"Kopi Janji Jiwa Jilid 998", area:"Sail", rating:4.6, price:"Rp10k–25k", vibes:["Budget Friendly","Nongkrong"], emoji:"☕", c1:"#FECACA", c2:"#B91C1C", open:7, close:22, menu:"Kopi Susu, Toast, Caramel Macchiato", placeId:"ChIJu3kuaCqv1TERfeJuXOwTb3o" },
  { id:93, name:"Kopi Kenangan SKA", area:"SKA Mall", rating:4.6, price:"Rp18k–32k", vibes:["Modern","Budget Friendly","Aesthetic"], emoji:"☕", c1:"#FCD34D", c2:"#D97706", open:10, close:22, menu:"Kopi Kenangan Mantan, Latte, Avocado Coffee" },
  { id:94, name:"CROCO by Monsieur Spoon", area:"Marpoyan Damai", rating:4.6, price:"Rp25k–60k", vibes:["Modern","Colorful","Cozy","Family","Brunch"], emoji:"🥐", c1:"#FCA5A5", c2:"#EF4444", open:10, close:22, menu:"Butter Croissant, Iced Crocoffee Aren, English Breakfast, CROCOchino" },
  { id:95, name:"Tomoro Coffee Sudirman", area:"Sudirman", rating:4.5, price:"Rp15k–30k", vibes:["Modern","Aesthetic","WFC Friendly"], emoji:"☕", c1:"#A5B4FC", c2:"#4338CA", open:8, close:22, menu:"Es Kopi Susu, Butterscotch Latte, Croissant" },
  { id:96, name:"Tomoro Coffee Rumbai", area:"Rumbai", rating:4.5, price:"Rp15k–30k", vibes:["Modern","Aesthetic","Cozy"], emoji:"☕", c1:"#A5B4FC", c2:"#4F46E5", open:8, close:20, menu:"Es Kopi Susu, Butterscotch Latte, Croissant" },
  { id:98, name:"Kopi Kulo Sudirman", area:"Pekanbaru Kota", rating:4.4, price:"Rp10k–22k", vibes:["Budget Friendly","Nongkrong","Modern"], emoji:"☕", c1:"#FBCFE8", c2:"#9D174D", open:9, close:22, menu:"Es Kopi Susu, Es Teh, Cokelat" },
  { id:109, name:"Titik Kumpul", area:"Sudirman", rating:4.5, price:"Rp15k–35k", vibes:["Community","Nongkrong","Cozy"], emoji:"📍", c1:"#6EE7B7", c2:"#047857", open:9, close:23, menu:"Kopi, Makanan, Ruang Komunitas" },
  { id:111, name:"Seduh Wangi", area:"Sukajadi", rating:4.5, price:"Rp15k–30k", vibes:["Aesthetic","Cozy","Budget Friendly"], emoji:"☕", c1:"#FDE68A", c2:"#B45309", open:8, close:22, menu:"Kopi Susu, Pisang Goreng, Nasi Goreng" },
  { id:113, name:"NEMU Coffee & Eatry", area:"Bukit Raya", rating:4.8, price:"Rp15k–30k", vibes:["Budget Friendly","Cozy","Nongkrong"], emoji:"🍽️", c1:"#FCA5A5", c2:"#DC2626", open:9, close:23, menu:"Coffee, Eatry, Makanan" },
  { id:116, name:"Coffee Toffee", area:"Lima Puluh", rating:4.4, price:"Rp25k–50k", vibes:["Modern","Aesthetic","Nongkrong"], emoji:"☕", c1:"#FDE68A", c2:"#D97706", open:10, close:24, menu:"Cappuccino, Coffee Toffee Signature, Pastry" },
  { id:118, name:"Bius Kopi", area:"Marpoyan Damai", rating:4.5, price:"Rp15k–30k", vibes:["Late Night","Cozy","Nongkrong"], emoji:"☕", c1:"#67E8F9", c2:"#0891B2", open:10, close:24, menu:"Kopi, Non-Kopi, Snack" },
  { id:120, name:"Leng Coffee Panam", area:"Binawidya", rating:4.6, price:"Rp18k–40k", vibes:["Aceh Style","Modern","Cozy"], emoji:"☕", c1:"#FDBA74", c2:"#C2410C", open:7, close:23, menu:"Kopi Aceh, Sate, Makanan Khas Aceh" },
  { id:121, name:"Bel Kopi", area:"Marpoyan Damai", rating:4.6, price:"Rp15k–35k", vibes:["WFC Friendly","Cozy","Aesthetic"], emoji:"☕", c1:"#A5B4FC", c2:"#6366F1", open:8, close:22, menu:"Coffee, Eatery, Capcay, Kentang Goreng" },
  { id:122, name:"Teko Kopi Arifin Ahmad", area:"Marpoyan Damai", rating:4.9, price:"Rp15k–35k", vibes:["Family","Cozy","Aesthetic"], emoji:"🍵", c1:"#FDE68A", c2:"#B45309", open:7, close:22, menu:"Es Teler, Vietnamese Drip, Kopi, Makanan" },
  { id:123, name:"Kala Bumi Coffee", area:"Sail", rating:4.5, price:"Rp18k–40k", vibes:["Industrial","Modern","Nongkrong"], emoji:"🏭", c1:"#CBD5E1", c2:"#334155", open:9, close:23, menu:"Kopi, Signature, Non-Kopi" },
  { id:124, name:"Major House Coffee", area:"Sukajadi", rating:4.5, price:"Rp20k–45k", vibes:["Breakfast","Brunch","Aesthetic"], emoji:"🥐", c1:"#FDE68A", c2:"#D97706", open:8, close:22, menu:"Breakfast, Brunch, Croissant, Coffee" },
  { id:126, name:"Pemuda City Walk", area:"Payung Sekaki", rating:4.4, price:"Rp15k–35k", vibes:["City Walk","Outdoor","Family"], emoji:"🚶", c1:"#86EFAC", c2:"#22C55E", open:10, close:22, menu:"Kopi, Makanan, Tenant" },
  { id:127, name:"Manans Little Space", area:"Tengku Bey", rating:4.5, price:"Rp15k–30k", vibes:["Cozy","Aesthetic","Nongkrong"], emoji:"☕", c1:"#FBCFE8", c2:"#BE185D", open:14, close:22, menu:"Kopi, Non-Kopi, Snack" },
  { id:128, name:"Kopi Oey Pekanbaru", area:"Binawidya", rating:4.4, price:"Rp10k–25k", vibes:["Budget Friendly","Nongkrong","Modern"], emoji:"☕", c1:"#FDE68A", c2:"#92400E", open:8, close:22, menu:"Kopi, Non-Kopi" },
  { id:129, name:"Rehat Coffee", area:"Pekanbaru Kota", rating:4.6, price:"Rp15k–35k", vibes:["Cozy","Nongkrong"], emoji:"🛋️", c1:"#C7D2FE", c2:"#6366F1", open:11, close:23, menu:"Kopi, Kopi Angan, Non-Kopi" },
  { id:131, name:"RR Cafe", area:"Bukit Raya", rating:4.4, price:"Rp15k–35k", vibes:["Cozy","Budget Friendly","Nongkrong"], emoji:"☕", c1:"#A5B4FC", c2:"#4F46E5", open:8, close:24, menu:"Kopi, Makanan, Snack" },
  { id:133, name:"Kopi Nira Tekenang Sruput", area:"Kulim", rating:4.6, price:"Rp8k–25k", vibes:["Traditional","Budget Friendly","Cozy"], emoji:"☕", c1:"#FDE68A", c2:"#A16207", open:7, close:24, menu:"Kopi Nira, Aneka Kopi, Makanan", placeId:"ChIJsR6kuTKv1TERY6mWuWhRUag" },
  { id:134, name:"Kedai Kopi Nusantara", area:"Payung Sekaki", rating:4.9, price:"Rp12k–28k", vibes:["Traditional","Cozy","Budget Friendly"], emoji:"☕", c1:"#FDE68A", c2:"#D97706", open:7, close:18, menu:"Kopi Nusantara, Makanan Khas", placeId:"ChIJcWEQifGp1TER5asltpCQlKI" },
  { id:138, name:"Point Coffee", area:"Simpang Tiga", rating:4.1, price:"Rp18k–25k", vibes:["Modern","Budget Friendly","WFC Friendly","Late Night","24 Jam"], emoji:"📍", c1:"#FCD34D", c2:"#B45309", open:0, close:24, menu:"Hot Latte, Kopi Pandan, aneka kopi & non-kopi" },
  { id:139, name:"Trove Coffee", area:"Marpoyan Damai", rating:4.5, price:"Rp18k–35k", vibes:["Cozy","WFC Friendly","Nongkrong","Late Night"], emoji:"🪙", c1:"#A5B4FC", c2:"#4F46E5", open:7, close:3, menu:"Kopi, Non-Kopi, snack (IG @trovecoffee.id)" },
  { id:142, name:"Pade Kuphi Durian", area:"Payung Sekaki", rating:4.5, price:"Rp15k–35k", vibes:["Cozy","Nongkrong","Late Night","Community","24 Jam"], emoji:"🫓", c1:"#FDBA74", c2:"#C2410C", open:0, close:24, menu:"Kopi, Makanan, TVRI Creative Hub" },
  { id:143, name:"Leton Coffee Chapter 3", area:"Simpang Tiga", rating:4.5, price:"Rp15k–30k", vibes:["Cozy","WFC Friendly","Budget Friendly","Late Night"], emoji:"🎯", c1:"#6EE7B7", c2:"#047857", open:9, close:23, menu:"Kopi, Matcha, Tea, free WiFi, AC" },
  { id:144, name:"Kopi Kopan", area:"Sail", rating:4.5, price:"Rp10k–30k", vibes:["Traditional","Pesisir Riau","Cozy","Family"], emoji:"☕", c1:"#FDE68A", c2:"#B45309", open:7, close:22, menu:"Bubur Kopan, Lempeng Sagu, Mie Kuah Udang, Kopi Kopan" },
  { id:146, name:"Dhapu Coffee & Space", area:"Bukit Raya", rating:4.4, price:"Rp18k–40k", vibes:["Live Music","Cozy","Nongkrong","24 Jam"], emoji:"🎵", c1:"#A5B4FC", c2:"#4F46E5", open:0, close:24, menu:"Kopi, Non-Kopi, Makanan, Live Music" },
  { id:147, name:"KEDAI KOPI KITA (KTIGA)", area:"Sekip", rating:5.0, price:"Rp12k–30k", vibes:["Live Music","Brunch","Cozy"], emoji:"☕", c1:"#FDE68A", c2:"#D97706", open:7, close:24, menu:"Kopi, Brunch, Makanan, Live Music Minggu malam" },
  { id:148, name:"Bandrek House 46", area:"Marpoyan Damai", rating:4.5, price:"Rp10k–30k", vibes:["Live Music","Traditional","Family"], emoji:"🍵", c1:"#FCD34D", c2:"#A16207", open:19, close:3, menu:"Bandrek Hangat, Kopi, Makanan, Live Music" },
  { id:149, name:"De Meetra Coffee", area:"Tuah Madani", rating:5.0, price:"Rp15k–30k", vibes:["Hidden Gem","Cozy","Minimalist"], emoji:"☕", c1:"#6EE7B7", c2:"#047857", open:10, close:23, menu:"De Fresco (Americano fruity), Kopi Creamy" },
  { id:151, name:"UMRI Coffee", area:"Rumbai", rating:4.4, price:"Rp15k–35k", vibes:["Sunset View","Outdoor","Campus"], emoji:"🌅", c1:"#FDBA74", c2:"#EA580C", open:10, close:22, menu:"Kopi, Non-Kopi, Snack, Sunset View" },
  { id:152, name:"Willton Cafe & Resto", area:"Senapelan", rating:4.5, price:"Rp25k–60k", vibes:["Family","Cozy","Aesthetic"], emoji:"🍽️", c1:"#A5B4FC", c2:"#4338CA", open:10, close:21, menu:"Western, Asian, Kopi, Dessert" },
  { id:153, name:"Soeka Rasa Kopitiam", area:"Marpoyan Damai", rating:4.5, price:"Rp12k–30k", vibes:["Family","Budget Friendly","Aesthetic"], emoji:"☕", c1:"#86EFAC", c2:"#15803D", open:8, close:22, menu:"Kopi, Makanan, Snack" },
  { id:155, name:"Er two cafe", area:"Sukajadi", rating:4.4, price:"Rp15k–30k", vibes:["Aesthetic","Cozy","Instagramable"], emoji:"☕", c1:"#FCA5A5", c2:"#B91C1C", open:9, close:21, menu:"Kopi, Matcha, Cakes, Dessert" },
  { id:156, name:"Tanjak Coffee and Resto", area:"Bukit Raya", rating:4.4, price:"Rp15k–35k", vibes:["Cozy","Community","Nongkrong"], emoji:"☕", c1:"#FDE68A", c2:"#A16207", open:7, close:23, menu:"Kopi, Makanan, Resto" },
  { id:157, name:"Zah Cafe", area:"Tuah Madani", rating:4.4, price:"Rp15k–30k", vibes:["Cozy","Warm","Social"], emoji:"☕", c1:"#C4B5FD", c2:"#7C3AED", open:9, close:22, menu:"Kopi, Non-Kopi, Snack" },
  { id:158, name:"Kedai Kopi Savasana", area:"Sekip", rating:4.4, price:"Rp12k–30k", vibes:["Outdoor","Family","Cozy"], emoji:"☕", c1:"#BEF264", c2:"#4D7C0F", open:7, close:17, menu:"Kopi, Makanan, Brunch" },
  { id:159, name:"Krema Koffie", area:"Pekanbaru Kota", rating:4.5, price:"Rp18k–35k", vibes:["Brunch","Modern","Cozy"], emoji:"☕", c1:"#FDE68A", c2:"#D97706", open:7, close:23, menu:"Kopi, Brunch, Dessert" },
  { id:160, name:"Forestre Coffee Lounge", area:"Pekanbaru Kota", rating:4.5, price:"Rp18k–40k", vibes:["Cozy","WFC Friendly","Coffee Lover"], emoji:"🌲", c1:"#86EFAC", c2:"#22C55E", open:6, close:18, menu:"Kopi, Manual Brew, Pastry" },
  { id:161, name:"Mr.Brewok Cafe & Resto", area:"Sail", rating:4.4, price:"Rp18k–40k", vibes:["Cozy","Nongkrong","Food"], emoji:"☕", c1:"#FDBA74", c2:"#C2410C", open:10, close:22, menu:"Kopi, Makanan, Resto" },
  { id:163, name:"Kedai Kopi KimTeng", area:"Kampung Bandar", rating:4.5, price:"Rp10k–25k", vibes:["Asian","Kopitiam","Family"], emoji:"🍜", c1:"#FCA5A5", c2:"#DC2626", open:7, close:22, menu:"Asian Cuisine, Kopi, Kopitiam" },
  { id:164, name:"Mit Coffee", area:"Pekanbaru Kota", rating:4.4, price:"Rp15k–35k", vibes:["WFC Friendly","Meeting Room","Cozy"], emoji:"☕", c1:"#6EE7B7", c2:"#047857", open:9, close:23, menu:"Kopi, Asian Taste, Snack, Private Meeting Room" },
  { id:166, name:"Mara Coffee Fundining", area:"Marpoyan Damai", rating:4.5, price:"Rp20k–45k", vibes:["Aesthetic","Instagramable","WFC Friendly"], emoji:"🏺", c1:"#FDE68A", c2:"#D97706", open:7, close:23, menu:"Kopi, Non-Kopi, Makanan Berat, Snack" },
  { id:167, name:"Bean There All Day", area:"Payung Sekaki", rating:4.6, price:"Rp25k–55k", vibes:["Cozy","Nongkrong","Aesthetic"], emoji:"🍝", c1:"#BBF7D0", c2:"#16A34A", open:7, close:23, menu:"Kopi, Pasta, Pizza, Chicken Nanban" },
  { id:168, name:"Breuu Coffee", area:"Bukit Raya", rating:4.1, price:"Rp15k–35k", vibes:["Cozy","Nongkrong","Brunch"], emoji:"☕", c1:"#FCD34D", c2:"#B45309", open:7, close:23, menu:"Mont Blanc, Kopi, Toast, Menu Sarapan" },
  { id:169, name:"PADUSSY PLUS COFFEE & SPACE", area:"Marpoyan Damai", rating:4.6, price:"Rp20k–45k", vibes:["Cozy","Aesthetic","Nongkrong","Outdoor"], emoji:"☕", c1:"#FDA4AF", c2:"#E11D48", open:9, close:24, menu:"Padussy Coffee, Lemon Cheesecake, Kopi, Snack" },
  { id:170, name:"Symphony Coffee bar 2", area:"Bukit Raya", rating:4.5, price:"Rp25k–50k", vibes:["Food","WFC Friendly","Cozy"], emoji:"🏆", c1:"#FDE68A", c2:"#D97706", open:8, close:23, menu:"WFC Friendly, Signature, Makanan" }
];

// Nama area asal (yang tertulis di data cafe) => nama area resmi
const AREA_ALIAS = {
  "Pekanbaru":           "Belum Dicek",
  "Pekanbaru Kota":      "Pekanbaru Kota",
  "Delima":              "Binawidya",
  "Sudirman":            "Pekanbaru Kota",
  "Ujung Sudirman":      "Pekanbaru Kota",
  "Kota Baru":           "Pekanbaru Kota",
  "Pasar Bawah":         "Pekanbaru Kota",
  "Cemara":              "Pekanbaru Kota",
  "Tepian Sungai Siak":  "Pekanbaru Kota",
  "Sukajadi":            "Sukajadi",
  "Kampung Melayu":      "Sukajadi",
  "Tampan":              "Belum Dicek",
  "Panam":               "Belum Dicek",
  "Arengka":             "Belum Dicek",
  "Arengka II":          "Belum Dicek",
  "S. Parman":           "Belum Dicek",
  "Soekarno-Hatta":      "Belum Dicek",
  "Soekarno Hatta":      "Belum Dicek",
  "SKA Mall":            "Binawidya",
  "Tuah Karya":          "Tuah Madani",
  "Simpang Baru":        "Binawidya",
  "Marpoyan":            "Marpoyan Damai",
  "Marpoyan Damai":      "Marpoyan Damai",
  "Wonorejo":            "Marpoyan Damai",
  "Arifin Ahmad":        "Marpoyan Damai",
  "Beringin":            "Marpoyan Damai",
  "Gobah":               "Marpoyan Damai",
  "Bukit Raya":          "Bukit Raya",
  "Simpang Tiga":        "Bukit Raya",
  "Tengku Bey":          "Bukit Raya",
  "Lima Puluh":          "Lima Puluh",
  "Sekip":               "Lima Puluh",
  "Labuh Baru":          "Payung Sekaki",
  "Paus":                "Payung Sekaki",
  "Simpang Empat":       "Payung Sekaki",
  "Rumbai":              "Rumbai",
  "Mustika":             "Rumbai",
  "Rumbai Pesisir":      "Rumbai",
  "Sail":                "Sail",
  "Jl. Durian":          "Belum Dicek",
  "Tenayan Raya":        "Tenayan Raya",
  "Lembah Sari":         "Rumbai",
  "Tangkerang Selatan":  "Bukit Raya",
  "Kampung Bandar":      "Senapelan",
  "Binawidya":          "Binawidya",
  "Payung Sekaki":      "Payung Sekaki",
  "Kulim":              "Kulim",
  "Senapelan":          "Senapelan",
  "Tuah Madani":        "Tuah Madani",
  "Rumbai Timur": "Rumbai",
};

CAFES.forEach(c => {
  c.kelurahan = c.area;
  c.area = AREA_ALIAS[c.area] || c.area;
});

const AREAS = ["Semua", ...[...new Set(CAFES.map(c=>c.area))]
  .sort((a,b)=>(a==="Belum Dicek")-(b==="Belum Dicek"))];

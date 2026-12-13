const SGD_RATE=14300,MYR_RATE=4300,WA='6588564049';
// [name,cat,seats,trans,selfIDR,driverIDR] (null self = not available; null driver = on request)
const F=[
["Toyota New Alphard","VIP","7 (Captain Seat)","AT",null,null],
["Toyota Innova Zenix Q","VIP","7 (Captain Seat)","AT",1200000,1900000],
["Toyota Innova Zenix G","MPV","7–8","AT",600000,1200000],
["Toyota Innova Reborn","MPV","7–8","AT",600000,1200000],
["Toyota Innova Venturer","VIP","7 (Captain Seat)","AT",600000,1200000],
["Toyota Fortuner","SUV","7","AT",1200000,1900000],
["Mitsubishi Pajero Sport","SUV","7","AT",1200000,1900000],
["Honda New HR-V","SUV","5","AT",600000,1000000],
["Toyota Raize","SUV","5","AT",300000,700000],
["Daihatsu Rocky","SUV","5","AT",300000,700000],
["Toyota Veloz","MPV","7","AT",350000,850000],
["Mitsubishi Xpander Sport","MPV","7","AT",350000,850000],
["Toyota Avanza","MPV","7","AT",300000,700000],
["Daihatsu Xenia","MPV","7","AT",300000,700000],
["Hyundai Stargazer","MPV","7","AT",300000,700000],
["Toyota Calya","MPV","7","AT",300000,700000],
["Honda Brio","City Car","5","AT",300000,700000],
["Toyota Hiace Commuter","Group / Bus","14–15","MT",null,1400000],
["Toyota Hiace Premio","Group / Bus","10–12","MT",null,2000000],
["Bus Medium","Group / Bus","25–33","MT",null,1700000]];

const FLEET_IMAGES={
  "Toyota New Alphard":{"src":"armada_image/toyota-new-alphard.png"},
  "Toyota Innova Zenix Q":{"src":"armada_image/toyota-innova-zenix-q.png"},
  "Toyota Innova Zenix G":{"src":"armada_image/toyota-innova-zenix-g.png"},
  "Toyota Innova Reborn":{"src":"armada_image/toyota-innova-reborn.png"},
  "Toyota Innova Venturer":{"src":"armada_image/toyota-innova-venturer.png"},
  "Toyota Fortuner":{"src":"armada_image/toyota-fortuner.png"},
  "Mitsubishi Pajero Sport":{"src":"armada_image/mitsubishi-pajero-sport.png"},
  "Honda New HR-V":{"src":"armada_image/honda-new-hrv.png"},
  "Toyota Raize":{"src":"armada_image/toyota-raize.png"},
  "Daihatsu Rocky":{"src":"armada_image/daihatsu-rocky.png"},
  "Toyota Veloz":{"src":"armada_image/toyota-veloz.png"},
  "Mitsubishi Xpander Sport":{"src":"armada_image/mitsubishi-xpander-sport.png"},
  "Toyota Avanza":{"src":"armada_image/toyota-avanza.png"},
  "Daihatsu Xenia":{"src":"armada_image/daihatsu-xenia.png"},
  "Hyundai Stargazer":{"src":"armada_image/hyundai-stargazer.png"},
  "Toyota Calya":{"src":"armada_image/toyota-calya.png"},
  "Honda Brio":{"src":"armada_image/honda-brio.png"},
  "Toyota Hiace Commuter":{"src":"armada_image/toyota-hiace-commuter.png"},
  "Toyota Hiace Premio":{"src":"armada_image/toyota-hiace-premio.png"},
  "Bus Medium":{"src":"armada_image/bus-medium.png"}
};

const T={
en:{
phone_id:"Indonesia phone",
phone_sg:"Singapore phone",
faq_title:"Frequently asked questions",
faq_intro:"Everything you need to know about car rentals, ferry pickups, private tours and booking with Castello.",
faq_help:"Still have a question?",
faq_help_text:"Tell us about your trip. Our team will help you choose a vehicle and plan your pick-up.",
faq_categories:"Browse by topic",
ft_description:"Private transport and car rental in Batam, with well-kept vehicles and friendly service for every journey.",
ft_navigation:"Navigation",
ft_fleet:"Our Fleet",
ft_booking:"Booking",
ft_contact:"Contact Us",
ft_address:"Address",
ft_hours:"Opening Hours",
ft_rights:"All rights reserved.",
hero_label:"Private transport & travel · Batam",
private_trip:"YOUR NEXT GETAWAY",
journey_from:"Your journey begins",
journey_to:"We'll take it from here",
journey_note:"Ferry pickups · Private tours · Golf trips",
n_home:"Home",
n_about:"About",
n_services:"Services",
nav_transport:"Transport", nav_tours:"Batam Tour Packages", nav_golf:"Golf Tours",
n_test:"Testimonials",
n_blog:"Blog",
n_faq:"FAQ",
n_contact:"Contact",
h_title:"Your Batam getaway, made effortless.",
h_sub:"Car rental, Batam private tours, golf packages, hotel and ferry tickets with well-kept vehicles and professional drivers.",
book_wa:"Book via WhatsApp",
explore:"Explore Fleet",
tr1:"Clean, recent fleet",
tr2:"SG/MY-friendly drivers",
tr3:"All-in: fuel & parking",
tr4:"Clear IDR/SGD/MYR prices",
featured:"Featured Fleet",
viewall:"View All 20 Vehicles →",
core:"Our Core Services",
sv1:"Transport",
sv1d:"Ferry pickups and chauffeur or self-drive rentals across Batam.",
sv2:"Batam Tours",
sv2d:"Barelang, city highlights, shopping and seafood.",
sv3:"Golf Packages",
sv3d:"Private transfers and tee-off coordination at top Batam courses.",
ab1:"Castello Travel & Transport is a Batam-based travel management and private transportation specialist dedicated to seamless cross-border journeys between Singapore, Malaysia, and Batam. Whether you are visiting for a weekend family getaway, a corporate trip, or a golf outing, we coordinate every detail from the moment you book—including HarbourFront and Tanah Merah ferry tickets, hotel reservations, terminal transfers, private car rentals with experienced chauffeurs, and tailored Batam tour and golf packages. With a clean, well-maintained fleet ranging from agile city cars and family MPVs to SUVs, executive VIP vehicles, and group vans or buses, we deliver punctual, transparent, and hassle-free hospitality that makes every trip effortless.",
ab_vm:"Vision & Mission",
ab2:"Safe vehicles, punctual ferry-terminal pickups and warm hospitality.",
ab_std:"Chauffeur & Fleet Standards",
ab3:"Regular engine and A/C checks, clean cabins before pickup, and mineral water on every With Driver trip.",
ab_loc:"Office",
ab4:"About 10 minutes from Batam Center Ferry Terminal.",
sA:"A. Car Rental & Chauffeur",
sB:"B. Batam Private Tours",
sC:"C. Batam Golf Packages",
tour1:"Full-Day City & Barelang Tour",
tour1d:"Barelang Bridge, Welcome to Batam, Cheng Ho Mosque, Nagoya/Grand Batam Mall, seafood dinner.",
tour2:"Shopping & Culinary Escape",
tour2d:"Weekend package for SG/MY visitors including ferry transfers.",
tour3:"Ferry & Hotel Help",
tour3d:"Round-trip ferry (Majestic / Sindo / BatamFast) and partner hotel vouchers.",
golf:"Private transfers plus tee-off coordination to Batam’s leading courses:",
w_driver:"With Driver (All-In)",
w_self:"Self-Drive",
day:"day",
onreq:"On Request – contact admin",
driverreq:"Driver Required / No Self-Drive",
seats:"Seats",
book:"Book This Car",
incl:"Includes driver, fuel, parking & water",
all:"All",
hours:"Daily 07.00–23.00 WIB (24-hour pickups by reservation).",
map:"Open in Google Maps",
f_title:"Booking via WhatsApp",
f_name:"Full name",
f_country:"Country",
f_phone:"Your WhatsApp number",
f_service:"Service",
f_car:"Vehicle",
f_date:"Start date",
f_days:"Duration (days)",
f_ferry:"Ferry arrival / pickup point",
f_notes:"Notes",
f_send:"Send Booking via WhatsApp",
rm:"Read Full Article",
close:"Close",

/* CTA ARTICLE */
cta_description:"Planning a shopping trip or culinary getaway in Batam? Let our team help arrange comfortable private transportation for your journey.",
cta_whatsapp:"Contact Us via WhatsApp"
},

id:{
phone_id:"Telepon Indonesia",
phone_sg:"Telepon Singapura",
faq_title:"Pertanyaan yang sering diajukan",
faq_intro:"Temukan informasi sewa mobil, penjemputan ferry, wisata privat, dan pemesanan bersama Castello.",
faq_help:"Masih ada pertanyaan?",
faq_help_text:"Ceritakan rencana perjalanan Anda. Tim kami siap membantu memilih armada dan mengatur penjemputan.",
faq_categories:"Pilih topik",
ft_description:"Layanan sewa mobil dan transportasi privat di Batam dengan armada terawat dan pelayanan ramah untuk setiap perjalanan Anda.",
ft_navigation:"Navigasi",
ft_fleet:"Armada Mobil",
ft_booking:"Pemesanan",
ft_contact:"Kontak Kami",
ft_address:"Alamat",
ft_hours:"Jam Operasional",
ft_rights:"Hak cipta dilindungi.",
hero_label:"Transportasi & wisata privat · Batam",
private_trip:"PERJALANAN ANDA",
journey_from:"Awal perjalanan Anda",
journey_to:"Kami siap menyambut",
journey_note:"Jemputan ferry · Tur privat · Wisata golf",
n_home:"Beranda",
n_about:"Tentang",
n_services:"Layanan",
nav_transport:"Transportasi", nav_tours:"Paket Tour Batam", nav_golf:"Tour Golf",
n_test:"Testimoni",
n_blog:"Blog",
n_faq:"FAQ",
n_contact:"Kontak",
h_title:"Jelajahi Batam, tanpa repot.",
h_sub:"Sewa mobil, tur privat Batam, paket golf, hotel dan tiket ferry dengan armada terawat dan sopir profesional.",
book_wa:"Pesan via WhatsApp",
explore:"Lihat Armada",
tr1:"Armada bersih & terbaru",
tr2:"Driver ramah turis SG/MY",
tr3:"All-in: BBM & parkir",
tr4:"Harga jelas IDR/SGD/MYR",
featured:"Armada Unggulan",
viewall:"Lihat Semua 20 Unit →",
core:"Layanan Utama",
sv1:"Transportasi",
sv1d:"Jemputan ferry, sewa mobil dengan sopir atau lepas kunci di seluruh Batam.",
sv2:"Tur Batam",
sv2d:"Barelang, kota, belanja dan seafood.",
sv3:"Paket Golf",
sv3d:"Antar-jemput privat dan koordinasi tee-off di lapangan golf terbaik Batam.",
ab1:"Castello Travel & Transport adalah penyedia layanan transportasi privat dan manajemen perjalanan yang berbasis di Batam, dengan fokus utama pada rute lintas batas Singapura, Malaysia, dan Batam. Baik untuk liburan akhir pekan bersama keluarga, perjalanan bisnis, maupun agenda golf, kami mengoordinasikan seluruh kebutuhan perjalanan Anda dalam satu layanan terpadu—mulai dari pengurusan tiket ferry dari HarbourFront dan Tanah Merah, reservasi hotel, antar-jemput pelabuhan, sewa mobil privat dengan driver berpengalaman, hingga paket wisata dan golf di Batam. Didukung pilihan armada yang bersih dan terawat, mulai dari city car, MPV keluarga, SUV, unit VIP eksekutif, hingga Hiace dan bus rombongan, kami memastikan setiap perjalanan berjalan tepat waktu, transparan, dan nyaman.",
ab_vm:"Visi & Misi",
ab2:"Kendaraan aman, penjemputan tepat waktu di pelabuhan, dan pelayanan ramah.",
ab_std:"Standar Chauffeur & Armada",
ab3:"Pemeriksaan rutin mesin dan AC, kabin bersih sebelum jemput, air mineral di setiap perjalanan With Driver.",
ab_loc:"Kantor",
ab4:"Sekitar 10 menit dari Pelabuhan Batam Center.",
sA:"A. Sewa Mobil & Chauffeur",
sB:"B. Paket Tur Privat Batam",
sC:"C. Paket Golf Batam",
tour1:"Tur Kota & Barelang Sehari Penuh",
tour1d:"Jembatan Barelang, Welcome to Batam, Masjid Cheng Ho, Nagoya/Grand Batam Mall, makan malam seafood.",
tour2:"Belanja & Kuliner Akhir Pekan",
tour2d:"Paket akhir pekan untuk tamu SG/MY termasuk antar-jemput ferry.",
tour3:"Bantuan Ferry & Hotel",
tour3d:"Tiket ferry PP (Majestic / Sindo / BatamFast) dan voucher hotel rekanan.",
golf:"Antar-jemput privat dan koordinasi tee-off ke lapangan unggulan Batam:",
w_driver:"Dengan Driver (All-In)",
w_self:"Lepas Kunci",
day:"hari",
onreq:"On Request – hubungi admin",
driverreq:"Tidak Bisa Lepas Kunci",
seats:"Kursi",
book:"Pesan Mobil Ini",
incl:"Termasuk driver, BBM, parkir & air mineral",
all:"Semua",
hours:"Setiap hari 07.00–23.00 WIB (penjemputan 24 jam sesuai reservasi).",
map:"Buka di Google Maps",
f_title:"Pemesanan via WhatsApp",
f_name:"Nama lengkap",
f_country:"Negara asal",
f_phone:"Nomor WhatsApp",
f_service:"Jenis layanan",
f_car:"Armada",
f_date:"Tanggal mulai",
f_days:"Durasi (hari)",
f_ferry:"Kedatangan ferry / titik jemput",
f_notes:"Catatan",
f_send:"Kirim Pesanan via WhatsApp",
rm:"Baca Selengkapnya",
close:"Tutup",

/* CTA ARTICLE */
cta_description:"Berencana menikmati wisata belanja dan kuliner di Batam? Tim kami siap membantu mengatur transportasi privat yang nyaman sesuai rencana perjalanan Anda.",
cta_whatsapp:"Hubungi Kami via WhatsApp"
}};

const TEST=[
["Tan Wei Ming","Tampines, Singapore","Family tour, Innova Zenix Q, 2 days. Pickup at Batam Center was right on time."],
["Marcus Lim & Golf Group","Jurong, Singapore","Golf trip 3D2N, Hiace Premio for 8 golfers with bags to Indah Puri & Palm Springs."],
["Ahmad Faizal","Johor Bahru, Malaysia","Business trip with Innova Reborn & Fortuner to Batamindo and Tanjung Uncang."],
["Rachel Koh","Bedok, Singapore","Weekend seafood & shopping in a Veloz. Clear SGD pricing, no hidden fees."]];

const BLOG_IMAGES=[
"assets/blog/must-visit-places-in-batam.jpg",
"assets/blog/best-malls-in-batam-for-shopping-and-food.jpg",
"assets/blog/choosing-a-trusted-singapore-batam-transport-provider.jpg",
"assets/blog/car-rental-in-batam-self-drive-vs-with-driver.jpg"
];

const BLOG_PAGES=[
"blog-tempat-wisata-batam.html",
"blog-mall-kuliner-batam.html",
"blog-travel-singapura-batam.html",
"blog-sewa-mobil-batam.html"
];

const BLOG=[
  {
    "en":[
      "Must-Visit Places in Batam",
      "A Batam getaway can bring together city sightseeing, coastal views, and time around the dining table. Start by deciding what matters most to your group: photographs, family activities, shopping, or a relaxed meal. A focused itinerary leaves room to enjoy each stop instead of spending the whole day rushing between destinations.\n\nBuild your route around the places you already want to see, such as Barelang Bridge, Engku Putri Square, or Vihara Duta Maitreya. Group nearby stops together and allow time for meals and breaks. If an island outing is part of your plan, discuss boat arrangements, weather conditions, and the time needed separately before combining it with a city tour.\n\nFor a short visit, share your ferry arrival and departure details with Castello when arranging your private tour. Tell us your group size, luggage needs, and preferred stops so we can help coordinate a suitable vehicle and pick-up plan. A little preparation makes it easier to balance sightseeing with a comfortable return to the terminal."
    ],
    "id":[
      "Tempat Wajib Dikunjungi di Batam",
      "Liburan ke Batam bisa menggabungkan wisata kota, pemandangan pesisir, dan waktu bersantai sambil menikmati kuliner. Mulailah dengan menentukan prioritas rombongan: berburu foto, aktivitas keluarga, belanja, atau makan bersama. Susunan perjalanan yang terarah memberi Anda waktu untuk menikmati setiap tempat tanpa harus terburu-buru berpindah tujuan.\n\nSusun rute berdasarkan tempat yang ingin dikunjungi, seperti Jembatan Barelang, Dataran Engku Putri, atau Vihara Duta Maitreya. Kelompokkan destinasi yang berdekatan dan sisakan waktu untuk makan serta beristirahat. Jika ingin memasukkan wisata pulau, bahas terlebih dahulu pengaturan kapal, kondisi cuaca, dan kebutuhan waktunya sebelum menggabungkannya dengan tur kota.\n\nUntuk kunjungan singkat, sampaikan jadwal kedatangan dan keberangkatan ferry kepada Castello saat mengatur tur privat. Informasikan jumlah peserta, kebutuhan bagasi, dan destinasi pilihan agar kami dapat membantu menyiapkan kendaraan serta penjemputan yang sesuai. Perencanaan sejak awal membantu Anda menikmati wisata dengan tetap menyediakan waktu yang cukup untuk kembali ke pelabuhan."
    ]
  },
  {
    "en":[
      "Best Malls in Batam for Shopping & Food",
      "A shopping day in Batam is easier to enjoy when you choose a few priorities before setting out. Whether your group is looking for fashion, gifts, or somewhere to sit down for lunch, avoid filling the itinerary with more stops than you can comfortably visit. Leave enough space in the schedule to browse without constantly checking the time.\n\nGrand Batam Mall, Nagoya Hill, Mega Mall Batam Center, BCS Mall, and One Batam Mall are options to consider when discussing your route. Choose stops around your hotel, arrival point, and the rest of your plans, then check the stores and opening hours that matter to you before travelling. Keep dietary preferences and the needs of children or older travellers in mind when arranging meal breaks.\n\nIf you expect to carry shopping bags alongside suitcases, mention this when booking your transport. Agree on pick-up locations and a practical return time with your driver, particularly when you have a ferry to catch. Castello can help coordinate private transport around your shopping and dining plans, with the route and service details agreed before your journey."
    ],
    "id":[
      "Mall Terbaik di Batam untuk Belanja & Kuliner",
      "Agenda belanja di Batam akan lebih nyaman jika Anda menentukan beberapa tujuan utama sebelum berangkat. Baik untuk mencari pakaian, oleh-oleh, maupun tempat makan bersama, hindari memasukkan terlalu banyak pemberhentian dalam satu hari. Berikan waktu yang cukup untuk melihat-lihat agar perjalanan tidak terasa dikejar jadwal.\n\nGrand Batam Mall, Nagoya Hill, Mega Mall Batam Center, BCS Mall, dan One Batam Mall dapat menjadi pilihan saat menyusun rute. Sesuaikan tujuan dengan lokasi hotel, titik kedatangan, dan agenda perjalanan lainnya, lalu cek toko serta jam operasional yang Anda butuhkan sebelum berkunjung. Pertimbangkan juga pilihan makanan dan kenyamanan anak-anak atau anggota keluarga lanjut usia ketika mengatur waktu istirahat.\n\nJika Anda membawa koper dan berencana berbelanja, sampaikan kebutuhan ruang tambahan saat memesan kendaraan. Sepakati lokasi penjemputan dan waktu kembali bersama driver, terutama jika harus mengejar jadwal ferry. Castello dapat membantu mengoordinasikan transportasi privat untuk agenda belanja dan kuliner Anda, dengan rute serta rincian layanan yang disepakati sebelum perjalanan."
    ]
  },
  {
    "en":[
      "Choosing a Trusted Singapore–Batam Transport Provider",
      "A comfortable cross-border trip starts with clear arrangements on both sides of the ferry journey. Before booking a transport provider, check its contact details and office address, and ask how the pick-up will work after you arrive in Batam. Keep a written confirmation of your booking so everyone in your group knows the agreed plan.\n\nAsk for a breakdown of the transport price, including the vehicle, driver, fuel, parking, service duration, and any additional charges that may apply. Confirm the number of passengers and the space needed for luggage rather than choosing a vehicle by appearance alone. It is also useful to discuss delayed arrivals, itinerary changes, and who to contact if you cannot find your driver.\n\nWhen enquiring with Castello, share your travel dates, ferry terminal, arrival time, group size, and intended destinations. If you also need ferry tickets, hotel arrangements, or a golf outing, include these in the same enquiry so the details can be coordinated. Review the final quotation and booking terms before confirming your trip."
    ],
    "id":[
      "Memilih Jasa Travel Terpercaya Singapura–Batam",
      "Perjalanan lintas batas yang nyaman dimulai dari pengaturan yang jelas sebelum dan sesudah penyeberangan ferry. Sebelum memilih penyedia transportasi, periksa kontak serta alamat kantornya dan tanyakan mekanisme penjemputan setelah tiba di Batam. Simpan konfirmasi pemesanan secara tertulis agar seluruh anggota rombongan memahami rencana yang telah disepakati.\n\nMintalah rincian biaya yang mencakup kendaraan, driver, BBM, parkir, durasi layanan, dan kemungkinan biaya tambahan. Pastikan kapasitas penumpang serta ruang bagasi sesuai kebutuhan, bukan hanya memilih berdasarkan tampilan kendaraan. Bahas pula penanganan keterlambatan kedatangan, perubahan rute, dan kontak yang dapat dihubungi jika Anda kesulitan menemukan driver.\n\nSaat menghubungi Castello, sertakan tanggal perjalanan, pelabuhan, waktu kedatangan, jumlah peserta, dan tujuan kunjungan. Jika Anda juga membutuhkan tiket ferry, reservasi hotel, atau agenda golf, sampaikan dalam permintaan yang sama agar kebutuhannya dapat dikoordinasikan. Periksa kembali penawaran akhir serta ketentuan pemesanan sebelum mengonfirmasi perjalanan."
    ]
  },
  {
    "en":[
      "Car Rental in Batam: Self-Drive vs With Driver",
      "The choice between self-drive and a chauffeur service depends on how you want to spend your time in Batam. Self-drive can suit travellers who prefer to manage their own route and are comfortable navigating an unfamiliar city. A vehicle with a driver can be more convenient for a family outing, a busy business schedule, or a day with several planned stops.\n\nCompare the full arrangement rather than the rental price alone. For self-drive, ask about eligibility, required documents, the deposit, fuel, vehicle handover, and return conditions before booking. For a chauffeur service, confirm the included hours, route coverage, passenger and luggage capacity, and any extra-time charges. These details help you choose a service that matches your plans.\n\nCastello offers transport options for different group sizes and travel needs. Tell us whether your priority is flexibility, a relaxed sightseeing day, terminal transfers, or a coordinated group journey. Our team can help you review the available vehicle and service options, then confirm the inclusions and booking requirements for your chosen arrangement."
    ],
    "id":[
      "Sewa Mobil di Batam: Lepas Kunci vs Dengan Driver",
      "Pilihan antara lepas kunci dan kendaraan dengan driver bergantung pada cara Anda ingin menikmati Batam. Lepas kunci dapat sesuai bagi wisatawan yang ingin mengatur rute sendiri dan nyaman berkendara di kota yang belum familiar. Layanan dengan driver bisa lebih praktis untuk liburan keluarga, jadwal bisnis yang padat, atau perjalanan dengan beberapa destinasi.\n\nBandingkan keseluruhan layanan, bukan hanya harga sewanya. Untuk lepas kunci, tanyakan kelayakan penyewa, dokumen yang diperlukan, deposit, BBM, serah terima kendaraan, dan ketentuan pengembalian sebelum memesan. Untuk layanan dengan driver, pastikan durasi, cakupan rute, kapasitas penumpang dan bagasi, serta biaya kelebihan waktu. Informasi ini membantu Anda memilih layanan yang sesuai dengan rencana perjalanan.\n\nCastello menyediakan pilihan transportasi untuk berbagai jumlah peserta dan kebutuhan perjalanan. Sampaikan apakah prioritas Anda adalah fleksibilitas, wisata santai, antar-jemput pelabuhan, atau perjalanan rombongan yang terkoordinasi. Tim kami dapat membantu meninjau pilihan kendaraan dan layanan yang tersedia, kemudian mengonfirmasi fasilitas serta persyaratan pemesanan untuk pilihan Anda."
    ]
  }
];

const FAQ_GROUPS=[
  {
    "slug":"with-driver",
    "title":{"en":"With Driver — All-In Package","id":"Sewa Mobil Dengan Sopir"},
    "icon":"<path d=\"m4 10 2-6h12l2 6M3 10h18v8H3zm2 8v3m14-3v3M6 14h2m8 0h2\"/>",
    "items":[
      {
        "number":1,
        "id":["Apa saja yang sudah termasuk dalam harga paket With Driver?","Harga paket *With Driver* sudah bersifat **All-In**, meliputi unit mobil pilihan Anda, jasa driver profesional yang ramah dan berpengalaman, bahan bakar minyak (BBM) untuk pemakaian di area Batam, biaya parkir di seluruh lokasi wisata/mall/pelabuhan, serta air mineral untuk penumpang."],
        "en":["What is included in the With Driver (All-In) rental rate?","Our With Driver rate is **All-In**, covering the vehicle rental, an experienced and friendly chauffeur, fuel (petrol/diesel) within Batam, parking fees at all malls, attractions, and ferry terminals, plus complimentary bottled mineral water."]
      },
      {
        "number":2,
        "id":["Berapa lama durasi pemakaian per hari untuk paket With Driver?","Durasi pemakaian standar adalah **10 hingga 12 jam per hari**, dengan jadwal penjemputan dan pengantaran yang fleksibel menyesuaikan jam kedatangan dan keberangkatan ferry maupun penerbangan Anda."],
        "en":["How many hours per day does the With Driver package cover?","Standard daily usage is **10 to 12 hours per day**, with flexible pick-up and drop-off schedules tailored to your ferry arrival and departure times."]
      },
      {
        "number":3,
        "id":["Apakah ada biaya tambahan jika pemakaian melebihi batas waktu (overtime)?","Jika pemakaian melebihi 12 jam dalam sehari, akan dikenakan biaya *overtime* yang sangat wajar (sekitar 10% dari harga sewa harian per jam). Driver kami akan selalu mengonfirmasi terlebih dahulu sebelum jam sewa berakhir."],
        "en":["Is there an overtime fee if we exceed the daily usage limit?","If your trip exceeds 12 hours in a single day, a reasonable overtime charge applies (approximately 10% of the daily rate per hour). Our driver will always check with you in advance before the time limit ends."]
      },
      {
        "number":4,
        "id":["Apakah driver Castello Travel & Transport bisa berbahasa Inggris?","Ya, tim driver kami terbiasa melayani tamu mancanegara dari Singapura dan Malaysia sehingga mampu berkomunikasi dengan baik menggunakan Bahasa Inggris dasar/percakapan maupun Bahasa Indonesia dan Melayu."],
        "en":["Do Castello Travel & Transport drivers speak English?","Yes, our chauffeurs regularly serve guests from Singapore and Malaysia and can communicate comfortably in conversational English as well as Bahasa Indonesia and Malay."]
      },
      {
        "number":5,
        "id":["Apakah wajib memberikan uang tip kepada driver?","Pemberian tip tidak wajib karena jasa driver sudah termasuk dalam paket. Namun, jika Anda puas dengan pelayanan driver selama perjalanan, apresiasi berupa tip sangat dihargai."],
        "en":["Is tipping the driver mandatory?","Tipping is not mandatory as the chauffeur fee is already included. However, if you are pleased with the service, a gratuity is always warmly appreciated."]
      }
    ]
  },
  {
    "slug":"self-drive",
    "title":{"en":"Self-Drive Car Rental","id":"Sewa Mobil Lepas Kunci"},
    "icon":"<circle cx=\"8\" cy=\"8\" r=\"5\"/><path d=\"m12 12 9 9m-5-5 3-3m-6 0 3-3\"/>",
    "items":[
      {
        "number":6,
        "id":["Apa saja syarat untuk menyewa mobil lepas kunci (Self-Drive)?","Penyewa wajib memiliki **SIM A** yang masih berlaku (untuk WNI) atau **SIM Internasional / SIM Singapura & Malaysia** yang aktif (untuk WNA), menyerahkan fotokopi/foto **KTP atau Paspor**, tiket pulang-pergi atau bukti pemesanan hotel di Batam, serta deposit jaminan sementara yang akan dikembalikan penuh saat mobil selesai disewa."],
        "en":["What are the requirements for Self-Drive car rental?","Renters must hold a valid **Indonesian SIM A** (for locals) or a valid **International Driving Permit / Singapore & Malaysia driving license** (for foreign visitors), provide a copy of **ID Card (KTP) or Passport**, return ferry/flight tickets or hotel booking confirmation, and a refundable security deposit."]
      },
      {
        "number":7,
        "id":["Apakah semua unit mobil bisa disewa lepas kunci?","Sebagian besar unit City Car, MPV, dan SUV tersedia untuk lepas kunci. Namun, unit khusus seperti **Toyota New Alphard**, **Toyota Hiace Commuter**, **Toyota Hiace Premio**, dan **Bus Medium** hanya tersedia dengan paket *With Driver* demi kenyamanan dan keamanan operasional."],
        "en":["Are all vehicles available for Self-Drive?","Most of our City Cars, MPVs, and SUVs are available for self-drive. However, **Toyota New Alphard**, **Toyota Hiace Commuter**, **Toyota Hiace Premio**, and **Medium Buses** are strictly available with our professional driver only."]
      },
      {
        "number":8,
        "id":["Bagaimana sistem hitungan waktu untuk sewa lepas kunci?","Sewa lepas kunci dihitung per **24 jam** sejak waktu serah terima unit. Misalnya, jika unit diserahkan pukul 10.00 WIB hari ini, maka waktu pengembalian adalah pukul 10.00 WIB keesokan harinya."],
        "en":["How is the rental duration calculated for Self-Drive?","Self-drive rentals are calculated on a **24-hour basis** from the time of vehicle handover. For example, if you pick up the car at 10:00 AM today, return time is 10:00 AM the following day."]
      },
      {
        "number":9,
        "id":["Apakah unit lepas kunci bisa diantar ke pelabuhan ferry atau bandara?","Bisa. Kami melayani pengantaran dan penjemputan unit langsung di **Pelabuhan Ferry Batam Center, Harbour Bay, Sekupang, Bandara Hang Nadim**, maupun hotel tempat Anda menginap di area Batam Kota dan Nagoya."],
        "en":["Can the self-drive car be delivered to the ferry terminal or airport?","Yes, we provide vehicle delivery and collection directly at **Batam Center Ferry Terminal, Harbour Bay, Sekupang, Hang Nadim Airport**, or your hotel in Batam Center and Nagoya."]
      }
    ]
  },
  {
    "slug":"ferry-hotel",
    "title":{"en":"Singapore ⇄ Batam, Ferry & Hotels","id":"Singapura ⇄ Batam, Ferry & Hotel"},
    "icon":"<path d=\"m3 14 9-3 9 3-3 6H6l-3-6Zm4-1V5h10v8M12 5V2M3 22l3-1 3 1 3-1 3 1 3-1 3 1\"/>",
    "items":[
      {
        "number":10,
        "id":["Di pelabuhan ferry mana saja tim Castello bisa menjemput?","Kami melayani penjemputan di seluruh pelabuhan ferry internasional di Batam, yaitu **Batam Center Ferry Terminal**, **Harbour Bay Ferry Terminal**, **Sekupang Ferry Terminal**, dan **Nongsapura Ferry Terminal**. Driver kami akan menunggu di pintu kedatangan sambil membawa papan nama Anda."],
        "en":["Which ferry terminals in Batam do you cover for pick-up?","We cover all international ferry terminals in Batam: **Batam Center, Harbour Bay, Sekupang, and Nongsapura**. Our driver will greet you right at the arrival gate holding a personalized name sign."]
      },
      {
        "number":11,
        "id":["Apakah Castello Travel & Transport juga membantu pemesanan tiket ferry SG–Batam dan hotel?","Ya, kami menyediakan layanan terpadu (*one-stop travel*). Anda dapat memesan tiket ferry pulang-pergi (*Majestic Fast Ferry, Sindo Ferry, BatamFast*) serta kamar hotel rekanan di Batam sekaligus dalam satu paket bersama transportasi Anda."],
        "en":["Can you help arrange Singapore–Batam ferry tickets and hotel bookings?","Yes, we offer a one-stop travel service. We can arrange your round-trip ferry tickets (*Majestic, Sindo, or BatamFast*) along with partner hotel bookings in Batam bundled seamlessly with your private transport."]
      },
      {
        "number":12,
        "id":["Bagaimana jika jadwal ferry dari Singapura mengalami keterlambatan (delay)?","Tidak perlu khawatir. Tim operasional kami memantau jadwal kedatangan ferry secara berkala. Driver akan tetap menunggu kedatangan Anda di pelabuhan tanpa dikenakan biaya tunggu tambahan."],
        "en":["What happens if our ferry from Singapore is delayed?","No need to worry. Our operations team actively tracks ferry arrival schedules, and your driver will wait for you at the terminal with no extra waiting charges."]
      }
    ]
  },
  {
    "slug":"tours-golf",
    "title":{"en":"Private Tours & Golf Trips","id":"Wisata Privat & Paket Golf"},
    "icon":"<path d=\"M5 21V3m0 1c5-4 9 4 14 0v10c-5 4-9-4-14 0\"/>",
    "items":[
      {
        "number":13,
        "id":["Apakah itinerary Batam Private Tour bisa disesuaikan dengan keinginan kami?","Tentu saja. Seluruh paket *Private Tour* kami bersifat fleksibel. Anda bebas memilih destinasi yang ingin dikunjungi—mulai dari Jembatan Barelang, kuliner seafood tepi laut, wisata belanja di Grand Batam Mall / Nagoya Hill, spa & pijat tradisional, hingga wisata religi/budaya—atau meminta rekomendasi rute terbaik dari tim kami."],
        "en":["Can we customize our Batam Private Tour itinerary?","Absolutely. All our private tours are 100% customizable. You can choose your preferred stops—Barelang Bridge, waterfront seafood restaurants, shopping at Grand Batam Mall or Nagoya Hill, traditional spa, or cultural landmarks—or let our team craft the ideal route for you."]
      },
      {
        "number":14,
        "id":["Lapangan golf mana saja yang dilayani untuk paket Batam Golf Trip?","Kami melayani antar-jemput privat maupun koordinasi jadwal *tee-off* ke seluruh lapangan golf ternama di Batam, termasuk **Indah Puri Golf Resort, Southlinks Country Club, Palm Springs Golf & Country Club, Tering Bay Golf & Country Club, dan Bukit Indah Sukajadi Golf**."],
        "en":["Which golf courses in Batam are covered in your Golf Packages?","We provide private transfers and tee-off coordination for all premier golf courses in Batam, including **Indah Puri, Southlinks, Palm Springs, Tering Bay, and Bukit Indah Sukajadi Golf**."]
      },
      {
        "number":15,
        "id":["Unit mobil apa yang paling cocok untuk rombongan golf beserta tas stik golf?","Untuk 3–4 pegolf lengkap dengan tas stik golf, kami merekomendasikan **Toyota Innova Zenix / Reborn** atau **Toyota Fortuner**. Untuk rombongan 6–10 pegolf, **Toyota Hiace Commuter** atau **Toyota Hiace Premio** memiliki ruang bagasi luas yang sangat nyaman untuk seluruh tas golf."],
        "en":["Which vehicle is recommended for a golf group carrying golf bags?","For 3–4 golfers with golf bags, we recommend the **Toyota Innova Zenix / Reborn** or **Toyota Fortuner**. For groups of 6–10 golfers, our **Toyota Hiace Commuter** or **Toyota Hiace Premio** offers generous luggage space for all golf bags."]
      }
    ]
  },
  {
    "slug":"booking-payment",
    "title":{"en":"Booking, Payment & Cancellation","id":"Pemesanan, Pembayaran & Pembatalan"},
    "icon":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"15\" rx=\"2\"/><path d=\"M7 3v4m10-4v4M3 11h18m-14 4h3m4 0h3\"/>",
    "items":[
      {
        "number":16,
        "id":["Bagaimana cara melakukan pemesanan di Castello Travel & Transport?","Anda dapat langsung mengisi formulir pemesanan di halaman **Booking / Kontak** atau menghubungi admin kami via WhatsApp di nomor **`+65 8856 4049`**. Informasikan tanggal sewa, pilihan mobil/paket, jumlah peserta, serta jadwal penjemputan."],
        "en":["How do I make a booking with Castello Travel & Transport?","Simply fill out the booking form on our **Booking / Contact** page or message our team directly on WhatsApp at **`+65 8856 4049`** with your travel dates, preferred vehicle or package, group size, and pick-up details."]
      },
      {
        "number":17,
        "id":["Mata uang dan metode pembayaran apa saja yang diterima?","Kami menerima pembayaran dalam **IDR (Rupiah)**, **SGD (Dolar Singapura)**, maupun **MYR (Ringgit Malaysia)** dengan kurs transparan (`1 SGD = Rp14.300` / `1 MYR = Rp4.300`). Pembayaran dapat dilakukan melalui Transfer Bank Indonesia, PayNow / Transfer SGD, atau tunai langsung saat penjemputan."],
        "en":["What currencies and payment methods do you accept?","We accept payments in **IDR**, **SGD**, and **MYR** using transparent exchange rates (`1 SGD = Rp14,300` / `1 MYR = Rp4,300`). Payment can be made via Indonesian Bank Transfer, Singapore PayNow / Bank Transfer, or cash upon pick-up."]
      },
      {
        "number":18,
        "id":["Bagaimana kebijakan perubahan jadwal (reschedule) atau pembatalan?","Perubahan tanggal pemesanan (*reschedule*) dapat dilakukan secara gratis maksimal **24 jam sebelum jadwal penjemputan** (selama ketersediaan armada masih ada). Untuk pembatalan mendadak pada hari-H, biaya administrasi dapat berlaku sesuai ketentuan paket yang dipesan."],
        "en":["What is your rescheduling or cancellation policy?","Free rescheduling is available up to **24 hours prior to your scheduled pick-up** (subject to vehicle availability). Same-day cancellations may incur an administrative fee depending on the booked package."]
      }
    ]
  }
];

let lang='en',cat='all',mode='driver';
try{lang=localStorage.getItem('castello_lang')||'en'}catch(e){}
if(!['en','id'].includes(lang))lang='en';

const t=k=>T[lang][k]||T.en[k]||k,$=s=>document.querySelector(s);
const rp=n=>'Rp'+n.toLocaleString('id-ID');
const wa=m=>`https://wa.me/${WA}`+(m?`?text=${encodeURIComponent(m)}`:'');

function price(f){
 const p=mode==='driver'?f[5]:f[4];
 if(mode==='driver'&&p==null)return `<div class="price" style="font-size:16px">${t('onreq')}</div>`;
 if(p==null)return `<span class="tag warn">${t('driverreq')}</span>`;
 return `<div class="price">${rp(p)} <small>/ ${t('day')}</small></div><div class="sub">(~SGD ${Math.round(p/SGD_RATE)} / RM ${Math.round(p/MYR_RATE)})</div>`;
}

function card(f){
 const photo=FLEET_IMAGES[f[0]];
 const unavailable=mode==='self'&&f[4]==null;
 return `<div class="c fleet-card"><figure class="fleet-image"><img src="${photo.src}" alt="${f[0]}" width="350" height="230" loading="lazy" decoding="async"></figure><div class="fleet-top"><span class="tag">${f[1]}</span></div><h3>${f[0]}</h3><p class="vehicle-spec">${f[2]} ${t('seats')} &nbsp;·&nbsp; ${f[3]}</p>${price(f)}${mode==='driver'?`<p class="sub inclusions">${t('incl')}</p>`:''}<div class="card-action"><button class="btn n" data-car="${f[0]}" data-driver="${unavailable}">${unavailable?t('w_driver'):t('book')}</button></div></div>`;
}

let fleetExpanded=false;
const FLEET_PREVIEW=4;
function updateFleetVisibility(){
 const cards=[...document.querySelectorAll('#fleet .fleet-card')];
 cards.forEach((card,i)=>card.hidden=!fleetExpanded&&i>=FLEET_PREVIEW);
 const button=$('#fleet-toggle');
 if(!button)return;
 button.hidden=cards.length<=FLEET_PREVIEW;
 button.setAttribute('aria-expanded',String(fleetExpanded));
 button.textContent=fleetExpanded?(lang==='id'?'Tampilkan lebih sedikit':'Show less'):(lang==='id'?'Lihat lebih banyak':'View more')+` (${Math.max(0,cards.length-FLEET_PREVIEW)})`;
}
function renderFleet(){
 const cats=['all','City Car','MPV','SUV','VIP','Group / Bus'];
 if($('#cats'))$('#cats').innerHTML=cats.map(c=>`<button class="${c===cat?'on':''}" data-cat="${c}">${c==='all'?t('all'):c}</button>`).join('');
 if($('#modes'))$('#modes').innerHTML=[['driver','w_driver'],['self','w_self']].map(m=>`<button class="${m[0]===mode?'on':''}" data-mode="${m[0]}">${t(m[1])}</button>`).join('');
 if($('#fleet'))$('#fleet').innerHTML=F.filter(f=>cat==='all'||f[1]===cat).map(card).join('');
 updateFleetVisibility();
 if($('#featured'))$('#featured').innerHTML=["Toyota New Alphard","Toyota Innova Zenix Q","Toyota Innova Reborn","Toyota Hiace Premio"].map(n=>card(F.find(f=>f[0]===n))).join('');
}

const tcard=x=>`<div class="c testimonial"><p class="star">★★★★★</p><p>“${x[2]}”</p><b>${x[0]}</b><div class="sub">${x[1]}</div></div>`;

function faqText(text){
 return text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/`([^`]+)`/g,'$1').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>');
}

function renderFaq(){
 const expanded=new Set([...document.querySelectorAll('#faqs details[open]')].map(el=>el.id));
 const icon=path=>`<svg class="size-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
 $('#faq-topics').innerHTML=FAQ_GROUPS.map(g=>`<a class="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 no-underline hover:border-yellow-400 hover:bg-yellow-50" href="#${g.slug}">${icon(g.icon)}<span>${faqText(g.title[lang])}</span></a>`).join('');
 $('#faqs').innerHTML=FAQ_GROUPS.map(g=>`<section class="mb-10 scroll-mt-28" id="${g.slug}" aria-labelledby="${g.slug}-title"><h2 class="mb-5 flex items-center gap-3 text-xl font-semibold sm:text-2xl" id="${g.slug}-title"><span class="inline-flex rounded-lg icon-badge p-3">${icon(g.icon)}</span>${faqText(g.title[lang])}</h2>${g.items.map(q=>`<details class="group" id="faq-${q.number}" ${expanded.has('faq-'+q.number)?'open':''}><summary class="flex list-none items-start gap-3 [&::-webkit-details-marker]:hidden"><span class="mt-0.5 shrink-0 text-xs font-semibold text-slate-600">${String(q.number).padStart(2,'0')}</span><span class="flex-1">${faqText(q[lang][0])}</span><svg class="mt-1 size-4 shrink-0 transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="faq-answer pt-1 text-sm leading-7 text-slate-600 sm:pl-7"><p>${faqText(q[lang][1])}</p>${q.number===16?`<a class="font-semibold text-[#102d50] underline underline-offset-4" href="booking.html">${t('ft_booking')} →</a>`:''}</div></details>`).join('')}</section>`).join('');
}

const BATAM_STOPS=['Welcome to Batam','Jembatan Barelang','Masjid Sultan Mahmud Riayat Syah','Eco Edu Park Batam','Masjid Agung Raja Hamidah','Puncak Beliung'];
const BINTAN_STOPS=['Gurun Pasir','Danau Biru','Treasure Bay Bintan','Lagoi Bay','Patung Penyu Bintan'];
const TOURS = [
 {slug:'tour-batam-2d1n.html', image:'assets/tours/private-tour-2d1n-castello-batam.webp', title:'PRIVATE TOUR 2D1N – BATAM', days:2, nights:1, sgd:175, place:'Batam', stops:BATAM_STOPS},
 {slug:'tour-batam-3d2n.html', image:'assets/tours/private-tour-3d2n-castello-batam.webp', title:'PRIVATE TOUR 3D2N – BATAM', days:3, nights:2, sgd:225, place:'Batam', stops:BATAM_STOPS},
 {slug:'tour-batam-4d3n.html', image:'assets/tours/private-tour-4d3n-castello-batam.webp', title:'PRIVATE TOUR 4D3N – BATAM', days:4, nights:3, sgd:255, place:'Batam', stops:BATAM_STOPS},
 {slug:'tour-bintan-4d3n.html', image:'assets/tours/private-tour-4d3n-castello-bintan.webp', title:'PRIVATE TOUR 4D3N – BINTAN', days:4, nights:3, sgd:255, place:'Bintan', stops:BINTAN_STOPS}
];
const tourBudget = tour => `SGD ${tour.sgd} /pax`;
const tourDuration = tour => lang==='id'?`${tour.days} hari ${tour.nights} malam`:`${tour.days} days, ${tour.nights} ${tour.nights===1?'night':'nights'}`;
function tourDescription(tour){
 const duration=tourDuration(tour);
 return lang==='id'?`Jelajahi ${tour.place} dalam private tour ${duration}, mulai SGD ${tour.sgd} /pax. Destinasi pilihan: ${tour.stops.join(', ')}.`:`Explore ${tour.place} on a private tour of ${duration}, from SGD ${tour.sgd} /pax. Featured destinations: ${tour.stops.join(', ')}.`;
}
function renderTours(){
 if($('#tours'))$('#tours').innerHTML=TOURS.map(tour=>`<a class="c service-card tour-card" href="${tour.slug}"><div class="tour-image"><img src="${tour.image}" alt="${faqText(tour.title)} — ${tourBudget(tour)}" width="1080" height="1080" loading="lazy" decoding="async"></div><span class="tag">PRIVATE TOUR</span><h3>${faqText(tour.title)}</h3><p class="sub">${tourDuration(tour)}</p><p class="price">${tourBudget(tour)}</p><span class="btn n">${t('rm')} →</span></a>`).join('');
 if(!$('#tour-article'))return;
 const tour=TOURS[Number($('#tour-article').dataset.tour)];
 $('#article-title').textContent=tour.title;
 document.title=tour.title+' | Castello Travel';
 document.querySelector('meta[name="description"]').setAttribute('content',`${tour.title} — ${tourBudget(tour)}. ${lang==='id'?'Lihat destinasi dan hubungi Castello untuk rencana perjalanan Anda.':'Explore featured destinations and contact Castello to plan your trip.'}`);
 $('#article-back').textContent=lang==='id'?'← Kembali ke Paket Tour':'← Back to Tour Packages';
 $('#article-body').innerHTML=`
 <p class="price tour-budget">${tourBudget(tour)}</p>
 <p class="tour-duration">${tourDuration(tour)}</p>
 <p>${tourDescription(tour)}</p>
 <figure class="tour-poster"><img src="${tour.image}" alt="${faqText(tour.title)} — ${tourBudget(tour)}" width="1080" height="1080" decoding="async"><figcaption>${tour.title} · ${tourBudget(tour)}</figcaption></figure>
 <h2>${lang==='id'?'Destinasi pilihan':'Featured destinations'}</h2>
 <ul class="tour-destinations">${tour.stops.map(stop=>`<li>${faqText(stop)}</li>`).join('')}</ul>
 <h2>${lang==='id'?'Rencana perjalanan':'Planning your trip'}</h2>
 <p>${lang==='id'?`Paket ini berdurasi ${tourDuration(tour)}. Diskusikan tanggal keberangkatan, titik penjemputan, jumlah peserta, dan destinasi prioritas bersama tim Castello. Urutan kunjungan serta alokasi waktu per hari akan disepakati saat pemesanan.`:`This package spans ${tourDuration(tour)}. Share your travel dates, pickup point, group size and preferred destinations with the Castello team. The order of visits and daily schedule will be agreed when booking.`}</p>
 <h2>${lang==='id'?'Harga dan detail pemesanan':'Price and booking details'}</h2>
 <p>${lang==='id'?`Harga mulai SGD ${tour.sgd} /pax. Hubungi kami untuk penawaran sesuai tanggal dan jumlah peserta Anda, serta konfirmasi hotel, transportasi, tiket ferry, tiket masuk, makan, dan biaya tambahan sebelum melakukan pembayaran.`:`Prices start at SGD ${tour.sgd} /pax. Contact us for a quotation for your dates and group size, and confirm accommodation, transport, ferry tickets, entrance fees, meals and any additional charges before payment.`}</p>`;
 $('#article-related-title').textContent=lang==='id'?'Paket tour lainnya':'More tour packages';
 $('#article-related').innerHTML=TOURS.filter(other=>other!==tour).map(other=>`<a href="${other.slug}">${faqText(other.title)}</a>`).join('');
 $('#article-cta-title').textContent=lang==='id'?'Pesan paket tour ini':'Book this tour package';
 $('#article-cta-description').textContent=lang==='id'?'Hubungi kami untuk ketersediaan, jumlah peserta, dan penawaran sesuai tanggal perjalanan Anda.':'Contact us for availability, group size and a quotation for your travel dates.';
 $('#tour-whatsapp').href=wa((lang==='id'?'Halo Castello Travel, saya tertarik dengan paket ':'Hello Castello Travel, I am interested in ')+tour.title+' ('+tourBudget(tour)+').');
}

const GOLF_PACKAGE = {
 title:'2D1N EXCLUSIVE GOLF ESCAPE IN BATAM!',
 images:['assets/tours/golf-tour-castello-travel-1.jpg','assets/tours/golf-tour-castello-travel-2.jpg'],
 en:{
  valid:'Valid for all golf courses in Batam',
  intro:'Enjoy a hassle-free golf getaway with Castello Travel & Transport! Choose your favourite course in Batam — Padang Golf Sukajadi, Southlinks, Palm Springs, Tering Bay, Batam Hills or Indah Puri — in one complete package.',
  includes:'Package includes',
  items:['2-way ferry ticket (Singapore ⇄ Batam)','2 rounds of golf (9 / 18 hole) at any golf course in Batam','1 night at Swiss-Belinn Batam, including daily breakfast — twin sharing room','Full-day private transport by Castello Travel & Transport, including dedicated driver and fuel'],
  rate:'Special rate',minimum:'Minimum booking: 4 pax',per:'Prices in SGD per person',
  excludes:'Package excludes',excluded:['Personal expenses and caddy tipping','Travel insurance and meals outside breakfast'],
  book:'Book this golf package'
 },
 id:{
  valid:'Berlaku untuk semua lapangan golf di Batam',
  intro:'Nikmati liburan golf tanpa ribet bersama Castello Travel & Transport! Bebas pilih dan main di lapangan golf favorit kamu di Batam — mulai dari Padang Golf Sukajadi, Southlinks, Palm Springs, Tering Bay, Batam Hills, hingga Indah Puri dalam satu paket lengkap.',
  includes:'Paket termasuk',
  items:['Tiket feri pulang-pergi (Singapura ⇄ Batam)','2 ronde golf (9 / 18 hole) di lapangan golf mana pun di Batam','Menginap 1 malam di Swiss-Belinn Batam, termasuk sarapan harian — kamar twin sharing','Transportasi privat sehari penuh oleh Castello Travel & Transport, termasuk driver khusus dan BBM'],
  rate:'Harga spesial',minimum:'Minimal pemesanan: 4 pax',per:'Harga dalam SGD per orang',
  excludes:'Paket tidak termasuk',excluded:['Pengeluaran pribadi dan tip caddy','Asuransi perjalanan dan makan di luar sarapan'],
  book:'Pesan paket golf ini'
 }
};
let golfSlide=0;
function updateGolfSlide(step){
 golfSlide=(golfSlide+step+GOLF_PACKAGE.images.length)%GOLF_PACKAGE.images.length;
 const img=$('#golf-slide-image');
 if(!img)return;
 img.src=GOLF_PACKAGE.images[golfSlide];
 img.alt=GOLF_PACKAGE.title+' — '+(lang==='id'?'Poster':'Poster')+' '+(golfSlide+1);
 $('#golf-slide-status').textContent=`${golfSlide+1} / ${GOLF_PACKAGE.images.length}`;
}
function renderGolf(){
 if(!$('#golf-package'))return;
 const copy=GOLF_PACKAGE[lang];

 $('#golf-package').innerHTML=`
 <article class="c golf-package-card" aria-labelledby="golf-package-title">
   <div class="golf-package-heading">     <span class="tag">2D1N · GOLF ESCAPE</span>

     <h3 id="golf-package-title">2D1N Exclusive Golf Escape in Batam</h3>

     <p class="golf-valid">${copy.valid}</p>

     <p>${copy.intro}</p>


   </div>

   <div class="golf-package-summary">

     <div class="golf-slider" role="region" aria-label="${lang==='id'?'Galeri paket golf':'Golf package gallery'}" aria-roledescription="carousel">
       <div class="golf-slide-frame"><img id="golf-slide-image" src="${GOLF_PACKAGE.images[golfSlide]}" alt="${GOLF_PACKAGE.title} — Poster ${golfSlide+1}" width="1080" height="1080" loading="lazy" decoding="async"></div>
       <div class="golf-slide-controls">
         <button class="btn o" type="button" data-golf-step="-1" aria-controls="golf-slide-image" aria-label="${lang==='id'?'Gambar sebelumnya':'Previous image'}">←</button>
         <span id="golf-slide-status" aria-live="polite" aria-atomic="true">${golfSlide+1} / ${GOLF_PACKAGE.images.length}</span>
         <button class="btn o" type="button" data-golf-step="1" aria-controls="golf-slide-image" aria-label="${lang==='id'?'Gambar berikutnya':'Next image'}">→</button>
       </div>
     </div>


   </div>

   <div class="golf-package-details">

     <div class="golf-rates">

       <h4>${copy.rate}</h4>

       <p class="golf-minimum">${copy.minimum}</p>

       <table>
         <caption>${copy.per}</caption>

         <thead>
           <tr>
             <th scope="col">Golf</th>
             <th scope="col">Weekday</th>
             <th scope="col">Weekend</th>
           </tr>
         </thead>

         <tbody>
           <tr>
             <th scope="row">18 Hole</th>
             <td>SGD 275</td>
             <td>SGD 295</td>
           </tr>

           <tr>
             <th scope="row">9 Hole</th>
             <td>SGD 265</td>
             <td>SGD 285</td>
           </tr>
         </tbody>
       </table>

     </div>

     <div class="golf-includes">
       <h4>${copy.includes}</h4>
       <ul>
         ${copy.items.map(item=>`<li>${item}</li>`).join('')}
       </ul>
     </div>


     <div class="golf-excludes">

       <h4>${copy.excludes}</h4>

       <ul>
         ${copy.excluded.map(item=>`<li>${item}</li>`).join('')}
       </ul>

     </div>

     <a
       class="btn n"
       id="golf-whatsapp"
       href="${wa((lang==='id'?'Halo Castello Travel, saya ingin memesan paket ':'Hello Castello Travel, I would like to book ')+GOLF_PACKAGE.title)}"
       target="_blank"
       rel="noopener"
     >
       ${copy.book} →
     </a>

   </div>

 </article>`;
}

function render(){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.getAttribute('data-i18n')));
 document.querySelectorAll('.sw button').forEach(b=>{
  b.classList.toggle('on',b.dataset.l===lang);
  b.setAttribute('aria-pressed',b.dataset.l===lang);
 });
 $('#services-toggle')?.setAttribute('aria-label',lang==='id'?'Buka kategori layanan':'Show service categories');
 renderFleet();
 renderTours();
 renderGolf();
 if($('#allTest'))$('#allTest').innerHTML=TEST.map(tcard).join('');
 if($('#blogs'))$('#blogs').innerHTML=BLOG.map((b,i)=>`<div class="c blog-card"><div class="blog-image"><img src="${BLOG_IMAGES[i]}" alt="${b[lang][0]}" width="350" height="230" loading="lazy" decoding="async"></div><h2>${b[lang][0]}</h2><p>${b[lang][1].slice(0,70)}…</p><a class="btn n" data-blog="${i}" aria-label="${t('rm')}: ${faqText(b[lang][0])}" href="${BLOG_PAGES[i]}">${t('rm')}</a></div>`).join('');
 if($('#blog-article'))renderArticle();
 if($('#faqs'))renderFaq();
 if($('#fcar')){
  const cur=$('#fcar').value;
  $('#fcar').innerHTML=F.map(f=>`<option>${f[0]}</option>`).join('');
  if(cur)$('#fcar').value=cur;
 }
 document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa('Hello Castello Travel, I would like to book.'));
}

function renderArticle(){
 const i=Number($('#blog-article').dataset.article),article=BLOG[i][lang];
 $('#article-title').textContent=article[0];
 $('#article-image').alt=article[0];
 document.title=article[0]+' | Castello Travel';
 document.querySelector('meta[name="description"]').setAttribute('content',article[1].split('\n\n')[0]);
 $('#article-body').replaceChildren();
 article[1].split('\n\n').forEach(text=>{
  const p=document.createElement('p');
  p.textContent=text;
  $('#article-body').appendChild(p);
 });
 $('#article-back').textContent=lang==='id'?'← Kembali ke Blog':'← Back to Blog';
 $('#article-related-title').textContent=lang==='id'?'Artikel lainnya':'More articles';
 $('#article-cta-title').textContent=lang==='id'?'Rencanakan perjalanan Anda ke Batam':'Plan your Batam trip';

 // CTA DESCRIPTION - tambahan
 $('#article-cta-description').textContent=t('cta_description');

 $('#article-related').innerHTML=BLOG.map((b,n)=>n===i?'':`<a class="article-related-link" href="${BLOG_PAGES[n]}"><span>${b[lang][0]}</span></a>`).join('');
}

let golfTouchStart=null;
document.addEventListener('touchstart',e=>{
 if(e.target.closest('.golf-slide-frame')&&e.touches.length===1)golfTouchStart={x:e.touches[0].clientX,y:e.touches[0].clientY};
 else golfTouchStart=null;
},{passive:true});
document.addEventListener('touchend',e=>{
 if(!golfTouchStart)return;
 const touch=e.changedTouches[0],dx=touch.clientX-golfTouchStart.x,dy=touch.clientY-golfTouchStart.y;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))updateGolfSlide(dx<0?1:-1);
 golfTouchStart=null;
},{passive:true});
document.addEventListener('touchcancel',()=>{golfTouchStart=null;},{passive:true});

function closeServices(){
 $('#services-menu').hidden=true;
 $('#services-toggle').setAttribute('aria-expanded','false');
}
document.addEventListener('click',e=>{
 if(!e.target.closest('.nav-services'))closeServices();
 if(e.target.closest('#services-menu a')){
  closeServices();
  $('#nav').classList.remove('open');
  $('#burger').setAttribute('aria-expanded','false');
 }
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.golfStep)updateGolfSlide(Number(b.dataset.golfStep));
 if(b.id==='fleet-toggle'){fleetExpanded=!fleetExpanded;updateFleetVisibility();}
 if(b.dataset.l){
  lang=b.dataset.l;
  try{localStorage.setItem('castello_lang',lang)}catch(x){}
  render();
 }
 if(b.dataset.cat){
  cat=b.dataset.cat;
  fleetExpanded=false;
  renderFleet();
 }
 if(b.dataset.mode){
  mode=b.dataset.mode;
  renderFleet();
 }
 if(b.dataset.car){
  const query=new URLSearchParams({car:b.dataset.car,service:mode==='driver'||b.dataset.driver==='true'?'0':'1'});
  location.href='booking.html?'+query.toString();
 }
 if(b.id==='services-toggle'){
  const open=b.getAttribute('aria-expanded')!=='true';
  b.setAttribute('aria-expanded',String(open));
  $('#services-menu').hidden=!open;
 }
 if(b.id==='burger')closeServices();
 if(b.id==='mc')closeModal();
 if(b.id==='burger')$('#burger').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
});

document.addEventListener('focusin',e=>{
 if(!e.target.closest('.nav-services'))closeServices();
});

let modalTrigger;

function closeModal(){
 $('#modal').classList.remove('on');
 if(modalTrigger)modalTrigger.focus();
}

$('#modal').addEventListener('click',e=>{
 if(e.target.id==='modal')closeModal();
});

document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(!$('#services-menu').hidden){closeServices();$('#services-toggle').focus();}
  closeModal();
  $('#nav').classList.remove('open');
  $('#burger').setAttribute('aria-expanded','false');
 }
 if(e.key==='Tab'&&$('#modal').classList.contains('on')){
  e.preventDefault();
  $('#mc').focus();
 }
});

$('#form')?.addEventListener('submit',e=>{
 e.preventDefault();
 const f=$('#form');
 if(!f.reportValidity())return;
 const m=`Hello Castello Travel, I would like to book:\nName: ${$('#fn').value}\nCountry: ${$('#fc').value}\nWhatsApp: ${$('#fp').value}\nService: ${$('#fs').value}\nVehicle: ${$('#fcar').value}\nStart date: ${$('#fd').value}\nDuration: ${$('#fdays').value} day(s)\nFerry/Pickup: ${$('#ff').value||'-'}\nNotes: ${$('#fnotes').value||'-'}`;
 window.open(wa(m),'_blank','noopener');
});

const today=new Date();

if($('#fd'))$('#fd').min=[
 today.getFullYear(),
 String(today.getMonth()+1).padStart(2,'0'),
 String(today.getDate()).padStart(2,'0')
].join('-');

$('#footer-year').textContent=new Date().getFullYear();

// Reuse the static HTML on first load; render again when language changes.
if(!document.documentElement.hasAttribute('data-prerendered')||lang!=='en')render();

if($('#form')){
 const query=new URLSearchParams(location.search);
 const service=query.get('service'),car=query.get('car');
 if(service!==null&&/^[0-4]$/.test(service))$('#fs').selectedIndex=Number(service);
 if(car&&F.some(f=>f[0]===car))$('#fcar').value=car;
 if(car&&F.find(f=>f[0]===car)?.[4]==null&&$('#fs').selectedIndex===1)$('#fs').selectedIndex=0;
}
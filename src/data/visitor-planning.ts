import type { TopicFaq } from './topics';

interface VisitorPlanning {
  highlights: string;
  rules: string;
  stay: string;
  faqs: TopicFaq[];
  hours?: string;
  price?: string;
  source?: string;
}

export const visitorPlanning: Partial<Record<string, VisitorPlanning>> = {
  "kabut-pelangi": {
    "highlights": "Di lembah Pronojiwo, air jatuh di antara dinding gelap dan kanopi; titik pandang yang teduh menonjolkan garis air di antara dedaunan.",
    "rules": "Tetapkan jam putar balik sebelum turun dan simpan ponsel dalam kantong kedap percikan.",
    "stay": "Pilih penginapan di Pronojiwo atau Sidomulyo untuk memulai kunjungan pagi tanpa perjalanan jauh ke lembah.",
    "faqs": [
      {
        "q": "Berapa biaya yang perlu disiapkan selain tiket?",
        "a": "Bawa uang tunai untuk kebutuhan di lokasi, termasuk parkir bila ditagih terpisah di pintu masuk."
      },
      {
        "q": "Apa yang dilakukan jika jalur lembah ditutup?",
        "a": "Tetap di area yang diizinkan petugas. Jangan mencari jalur turun lewat aliran atau kebun."
      }
    ]
  },
  "ranu-regulo": {
    "highlights": "Garis hutan mengelilingi tepian dan membentuk pantulan ketika angin rendah. Titik pengamatan terbaik berada di jalur yang menghadap air terbuka.",
    "rules": "Tetap di tepian yang dibuka; tanah lembap di luar jalur dapat ambles saat diinjak.",
    "stay": "Ranupani memudahkan kunjungan singkat ke danau. Untuk berkemah, gunakan area dan prosedur yang ditentukan taman nasional.",
    "faqs": [
      {
        "q": "Bisakah berpindah ke Ranu Pane dengan berjalan kaki?",
        "a": "Ya, kembali melalui penghubung pejalan kaki dari Regulo ke kawasan desa."
      },
      {
        "q": "Apakah kunjungan singkat memerlukan perlengkapan bermalam?",
        "a": "Tidak perlu membawa perlengkapan tenda untuk kunjungan harian; bawalah lapisan hangat untuk berjalan di tepian."
      }
    ]
  },
  "ranu-kumbolo": {
    "highlights": "Di jalur Semeru, sisi cekungan dan lereng yang mengapitnya menunjukkan bahwa kunjungan ke sini adalah bagian dari perjalanan pendakian.",
    "rules": "Jangan mengandalkan air danau sebagai satu-satunya persediaan. Siapkan air, perlengkapan dingin, dan waktu tempuh sesuai arahan pos.",
    "stay": "Jika perlu bermalam sebelum berangkat, pilih basis di Ranupani. Untuk bermalam di jalur, ikuti izin dan area yang ditetapkan pengelola.",
    "faqs": [
      {
        "q": "Apakah mobil dapat mencapai danau?",
        "a": "Kendaraan mengantar sampai kawasan pos Ranupani; perjalanan ke danau diteruskan melalui jalur pendakian resmi."
      },
      {
        "q": "Apa yang perlu dicek sebelum membeli perlengkapan atau memesan kendaraan?",
        "a": "Periksa kuota, izin, status jalur, serta titik dan waktu lapor di pos."
      }
    ]
  },
  "ranu-darungan": {
    "highlights": "Di Darungan, perubahan dari kebun ke hutan memberi konteks untuk melihat habitat burung dan anggrek di sekitar danau.",
    "rules": "Gunakan teropong dari jalur dan hindari memutar rekaman suara untuk memancing burung.",
    "stay": "Pilih basis di Pronojiwo agar mudah menemui petugas di akses Darungan pada pagi hari.",
    "faqs": [
      {
        "q": "Bisakah mengambil anggrek atau tanaman dari jalur?",
        "a": "Biarkan tumbuhan di habitatnya; gunakan foto untuk mencatat bentuk daun dan bunganya."
      },
      {
        "q": "Kapan perlu menghubungi petugas?",
        "a": "Hubungi petugas sebelum berangkat jika ingin masuk jalur konservasi atau melihat bagian Orchidarium yang dibuka."
      }
    ]
  },
  "gunung-wayang": {
    "highlights": "Jalur dari dekat menara Sawur membawa pengunjung ke punggung bukit yang membuka garis pandang ke Semeru.",
    "rules": "Saat turun, perlambat langkah di tikungan dan batu lepas. Sisakan cukup waktu untuk kembali sebelum pintu ditutup.",
    "stay": "Sumberwuluh atau Candipuro dapat dijadikan basis untuk tiba menjelang jam buka.",
    "faqs": [
      {
        "q": "Apa patokan selain nama Gunung Wayang?",
        "a": "Gunakan menara dekat akses Gunung Sawur sebagai patokan jalan, lalu cari pintu jalur Gunung Wayang."
      },
      {
        "q": "Apa yang bisa dilihat ketika Semeru tertutup awan?",
        "a": "Amati susunan punggung bukit di bagian depan dari titik pandang yang dibuka."
      }
    ],
    "hours": "Setiap hari, 07.30–15.30 WIB menurut SISParnas.",
    "price": "Rp5.000 menurut SISParnas.",
    "source": "https://sisparnas.kemenpar.go.id/p/59234"
  },
  "pura-mandara-giri": {
    "highlights": "Gerbang bata merah dan susunan pelataran menjelaskan peralihan dari area penerimaan menuju ruang ibadah.",
    "rules": "Pilih pakaian sopan, tanyakan batas pelataran kepada petugas, dan tunggu di luar lintasan ketika prosesi lewat.",
    "stay": "Pilih basis di Senduro jika ingin menggabungkan pura dengan tujuan lain di kecamatan yang sama.",
    "faqs": [
      {
        "q": "Bolehkah langsung masuk ke pelataran dalam?",
        "a": "Tanyakan batas kunjungan di gerbang; pelataran ibadah mengikuti arahan petugas pura."
      },
      {
        "q": "Apa yang bisa diamati dari halaman luar saja?",
        "a": "Lihat susunan bata gerbang dan garis batas antarpelataran dari tempat pengunjung diizinkan berdiri."
      }
    ]
  },
  "coban-sriti": {
    "highlights": "Dua aliran dan lembah Glidik menjadi ciri Coban Sriti; pendekatan dari Jogokereng berbeda dari pandangan Kalibening.",
    "rules": "Ikuti akses Tamanayu dan hentikan perjalanan jika petugas menutup jalur dekat tebing.",
    "stay": "Pilih basis di Pronojiwo. Tetapkan sisi akses sebelum memesan kendaraan agar turun di desa yang tepat.",
    "faqs": [
      {
        "q": "Apakah harus memakai jalur lama yang melintasi sungai?",
        "a": "Gunakan jalur kunjungan yang ditunjukkan petugas di Jogokereng, bukan jalur lama dalam cerita Coban Wolu."
      },
      {
        "q": "Bagaimana membedakan sisi peta sebelum berangkat?",
        "a": "Periksa bahwa tujuan kendaraan menyebut Jogokereng dan Tamanayu untuk rute ini."
      }
    ]
  },
  "sumber-telu": {
    "highlights": "Jalur kebun salak berakhir di tiga pancuran yang jatuh melewati batu basah dan teras rendah.",
    "rules": "Jangan berpijak di batu berlumut untuk mendekati pancuran. Dari jalur kering, cek ketiga aliran dengan mata terlebih dahulu.",
    "stay": "Pronojiwo cocok untuk memasangkan Sumber Telu dengan satu tujuan lain tanpa menambah perjalanan malam.",
    "faqs": [
      {
        "q": "Apa patokan untuk mulai mencari jalur di Mulyoarjo?",
        "a": "Mulai dari sekitar lapangan desa dan tanyakan jalan setapak menuju kebun salak."
      },
      {
        "q": "Bisakah berhenti sebentar tanpa masuk ke air?",
        "a": "Ya. Dari jalur kering, ketiga pancuran dapat dijadikan titik pengamatan dan foto."
      }
    ]
  },
  "tirtosari-view": {
    "highlights": "Di Penanggal, kolam mata air dan rumpun bambu menjadi dua bagian kunjungan dengan suasana berbeda.",
    "rules": "Pilih area kolam sesuai aktivitas, simpan pakaian ganti di tempat kering, dan tanyakan titik pengambilan foto sebelum masuk.",
    "stay": "Pilih basis di Candipuro bila ingin memasangkan pemandian dengan Hutan Bambu Sumbermujur.",
    "faqs": [
      {
        "q": "Apakah perlu membawa pakaian ganti?",
        "a": "Bawa pakaian ganti jika berenang atau mengikuti sesi foto bawah air."
      },
      {
        "q": "Bagaimana jika hanya ingin melihat kawasan?",
        "a": "Tanyakan akses pengunjung harian di loket dan gunakan jalur kering di sekitar kolam."
      }
    ]
  },
  "tirtowono": {
    "highlights": "Gazebo dan tepian kolam menjadi patokan untuk menata kunjungan keluarga sebelum memilih kedalaman air.",
    "rules": "Tetapkan satu gazebo sebagai titik temu dan dampingi anak di tepi kolam yang sesuai.",
    "stay": "Jarit atau pusat Candipuro sesuai untuk perjalanan singkat ke pemandian dan desa-desa sekitarnya.",
    "faqs": [
      {
        "q": "Di mana sebaiknya keluarga bertemu setelah berenang?",
        "a": "Sepakati gazebo atau tempat duduk dekat jalur yang terlihat dari kolam."
      },
      {
        "q": "Apakah pemandian ini berada di Penanggal?",
        "a": "Pemandian Tirtowono berada di Jarit. Pemandian Tirtosari View berada di Penanggal."
      }
    ]
  },
  "air-terjun-manggisan": {
    "highlights": "Setapak perkebunan berubah menjadi jalur hutan sebelum mencapai dinding batu dan kolam alami Manggisan.",
    "rules": "Jangan melintasi aliran yang naik atau keruh. Tentukan jam kembali agar keluar dari setapak sebelum gelap.",
    "stay": "Senduro cocok sebagai basis untuk berangkat ke Kandangan dan kembali sebelum malam.",
    "faqs": [
      {
        "q": "Apa yang dibawa dari desa sebelum berjalan?",
        "a": "Bawa air, alas kaki berdaya cengkeram, dan pelindung hujan."
      },
      {
        "q": "Apakah seluruh jalur cocok untuk mobil?",
        "a": "Kendaraan berhenti di area yang ditunjukkan warga; sisanya dilalui dengan berjalan kaki."
      }
    ]
  },
  "ranu-pane": {
    "highlights": "Danau, kebun sayur dan tepian berlumpur memperlihatkan peralihan dari ruang hidup desa Tengger ke kawasan Semeru.",
    "rules": "Hindari berjalan di sedimen dan pilih tepi yang stabil untuk melihat batas air dan kebun.",
    "stay": "Ranupani menjadi basis untuk kunjungan danau dan persiapan berjalan ke tujuan sekitar.",
    "faqs": [
      {
        "q": "Apakah danau menjadi titik mulai pendakian resmi?",
        "a": "Gunakan pos Ranupani untuk pendakian. Kunjungan tepian danau mengikuti akses desa."
      },
      {
        "q": "Apa yang perlu diperhatikan setelah hujan?",
        "a": "Tetap di jalur tepi yang keras dan jauhi sedimen baru yang terlihat datar tetapi lunak."
      }
    ]
  },
  "puncak-b29-argosari": {
    "highlights": "Punggung bukit Argosari menjadi latar saat kabut rendah mengisi lembah; garis bukit tetap terlihat ketika lautan awan belum terbentuk.",
    "rules": "Jaket dan lampu berguna sebelum fajar. Ikuti batas parkir dan keputusan petugas untuk ruas terakhir.",
    "stay": "Menginap di Argosari mempersingkat keberangkatan sebelum fajar; pilih Senduro jika akan berganti tujuan setelah turun.",
    "faqs": [
      {
        "q": "Bagaimana bila tidak ingin naik ojek?",
        "a": "Tanyakan tempat parkir dan pilihan berjalan di ruas akhir kepada petugas di Argosari."
      },
      {
        "q": "Apa alasan berangkat lebih awal?",
        "a": "Sediakan waktu untuk memeriksa akses di desa, lalu mencapai titik pandang sebelum fajar tanpa terburu-buru."
      }
    ]
  },
  "pemandian-selokambang": {
    "highlights": "Pepohonan di tepian menaungi kolam terbuka, memberi area pandang untuk melihat aktivitas pemandian sebelum memilih kolam.",
    "rules": "Kenali tangga masuk dan keluar sebelum berenang. Saat bersama anak, pilih kedalaman dan awasi dari jarak dekat.",
    "stay": "Pusat Lumajang praktis untuk menggabungkan kunjungan pemandian dengan alun-alun.",
    "faqs": [
      {
        "q": "Apakah SISParnas mencantumkan harga pada akhir pekan?",
        "a": "SISParnas menampilkan tarif hari biasa Rp7.000. Gunakan tarif yang tampil di loket untuk hari libur."
      },
      {
        "q": "Transportasi apa yang cocok dari pusat kota?",
        "a": "Mobil dan sepeda motor dapat melalui jalan beraspal menuju lokasi."
      }
    ],
    "hours": "Setiap hari, 07.30–15.30 WIB.",
    "price": "Hari biasa Rp7.000 menurut SISParnas.",
    "source": "https://sisparnas.kemenpar.go.id/p/52181"
  },
  "kawasan-situs-biting": {
    "highlights": "Susunan bata yang bertahan di Kutorenon menunjukkan arah garis pertahanan. Pengamatan dari jalur memberi konteks hubungan dinding dan sungai.",
    "rules": "Jangan melangkahi sisa struktur atau memindahkan bata. Tanyakan bagian terbuka kepada juru pelihara.",
    "stay": "Pusat Lumajang memberi akses untuk memasangkan Situs Biting dan Museum Daerah dalam perjalanan sejarah.",
    "faqs": [
      {
        "q": "Apa cara membaca dinding yang tersisa?",
        "a": "Lihat arah sambungan bata dan kaitannya dengan aliran sungai dari tepi jalur."
      },
      {
        "q": "Apakah pengunjung bebas masuk lahan di sekitar dinding?",
        "a": "Gunakan bagian yang dibuka dan minta arahan sebelum melewati kebun atau lahan warga."
      }
    ]
  },
  "candi-gedung-putri": {
    "highlights": "Sisa bata berada di antara sawah Selorejo; lebarnya susunan dan posisi sudut membantu membaca tapak tanpa menyentuh struktur.",
    "rules": "Ikuti akses yang ditunjukkan warga dan tetap di luar pematang yang licin atau rapuh.",
    "stay": "Candipuro praktis untuk singgah ke situs dari Penanggal atau Sumbermujur.",
    "faqs": [
      {
        "q": "Apa yang paling jelas terlihat di situs?",
        "a": "Perhatikan garis dan susunan bata yang tersisa, bukan bentuk bangunan utuh."
      },
      {
        "q": "Bagaimana melewati sawah tanpa mengganggu warga?",
        "a": "Gunakan jalan dusun dan lintasan yang ditunjukkan warga, serta hindari tanaman dan pematang."
      }
    ]
  },
  "alun-alun-lumajang": {
    "highlights": "Trotoar, pepohonan dan tepi lapangan memperlihatkan hubungan ruang publik dengan blok pusat kota.",
    "rules": "Gunakan penyeberangan dan ikuti sisi yang masih terbuka saat acara berlangsung.",
    "stay": "Pilih pusat Lumajang bila ingin kembali ke alun-alun pada sore hari tanpa kendaraan.",
    "faqs": [
      {
        "q": "Apakah nyaman untuk berjalan singkat?",
        "a": "Ambil trotoar sisi utara, kelilingi bagian lapangan yang terbuka, lalu kembali ke titik awal."
      },
      {
        "q": "Di mana menunggu ketika area tengah ramai?",
        "a": "Tentukan titik temu di tepi trotoar yang tidak menghalangi pengunjung lain."
      }
    ]
  },
  "tumpak-selo": {
    "highlights": "Dari tepi lintasan terlihat bagaimana rumpun bambu menaungi titik mulai dan jalur keluarnya peserta tubing.",
    "rules": "Tanyakan usia peserta, aturan pendamping, dan kondisi arus sebelum menyewa ban.",
    "stay": "Pusat Lumajang atau Sumbersuko memudahkan perjalanan harian ke Petahunan.",
    "faqs": [
      {
        "q": "Apa yang diperiksa sebelum anak mengikuti tubing?",
        "a": "Tanyakan batas usia dan aturan pelampung atau pendamping kepada petugas hari itu."
      },
      {
        "q": "Bisakah melihat lintasan tanpa menyewa ban?",
        "a": "Ya, ikuti jalur darat dan tunggu di luar area keluar peserta."
      }
    ]
  },
  "hutan-bambu-sumbermujur": {
    "highlights": "Lorong bambu rapat mengubah cahaya di jalur pejalan kaki; fungsi konservasi mata air memberi konteks pada rumpun yang dipertahankan.",
    "rules": "Pilih jalur kering dan jangan keluar untuk memotong batang atau mendekati satwa.",
    "stay": "Candipuro memudahkan kunjungan lanjutan ke Penanggal setelah berjalan di hutan bambu.",
    "faqs": [
      {
        "q": "Apakah ada tempat parkir di lokasi?",
        "a": "SISParnas mencatat tersedianya tempat parkir sepeda motor dan mobil."
      },
      {
        "q": "Apa sudut terbaik untuk melihat skala rumpun?",
        "a": "Berdiri di jalur dan arahkan pandangan sepanjang lorong untuk melihat batang dari pangkal hingga tajuk."
      }
    ]
  },
  "museum-daerah-lumajang": {
    "highlights": "Museum ini diresmikan pada 24 Agustus 2015. Mulai dari ruang kepurbakalaan untuk melihat prasasti, kemudian bandingkan dengan wayang krucil dan batik di ruang seni budaya.",
    "rules": "Baca kartu koleksi sebelum berpindah dan tanyakan izin foto untuk benda yang menarik perhatian.",
    "stay": "Pusat Lumajang cocok untuk menggabungkan museum dengan Situs Biting atau alun-alun.",
    "faqs": [
      {
        "q": "Ruang mana yang cocok untuk pengunjung yang tertarik sejarah awal Lumajang?",
        "a": "Mulai di ruang kepurbakalaan, lalu lihat bagaimana seni dan kebiasaan setempat ditampilkan di ruang kedua."
      },
      {
        "q": "Apakah museum buka pada akhir pekan?",
        "a": "Registrasi museum mencantumkan jadwal Senin–Jumat. Sabtu, Minggu, dan hari libur nasional tutup."
      }
    ],
    "hours": "Senin–Kamis 08.00–15.30 WIB, Jumat 08.00–15.00 WIB. Tutup Sabtu, Minggu, dan hari libur nasional.",
    "price": "Gratis menurut registrasi museum Kementerian Kebudayaan.",
    "source": "https://museum.kemenbud.go.id/museum/profile/museum%2Bdaerah%2Bkabupaten%2Blumajang"
  },
  "pantai-dampar": {
    "highlights": "Tebing bersebelahan dengan pasir gelap. Batas basah di kaki batu memperlihatkan seberapa jauh ombak menjangkau saat datang.",
    "rules": "Jangan masuk goa ketika gelombang mendekati mulutnya. Tetapkan jalur kembali di sisi yang tetap kering.",
    "stay": "Pasirian menjadi basis darat untuk menuju Bades tanpa mengandalkan tempat bermalam di tepi pantai.",
    "faqs": [
      {
        "q": "Apa yang perlu ditanyakan sebelum melewati jalan terakhir?",
        "a": "Tanyakan kondisi jalan berbatu dan area parkir kepada warga Bades."
      },
      {
        "q": "Bisakah memotret goa dari luar?",
        "a": "Ya. Pilih sudut kering yang memperlihatkan mulut goa dan kaki tebing dari jarak aman."
      }
    ]
  },
  "pantai-watu-pecak": {
    "highlights": "Hamparan pasir memperlihatkan garis air terbuka yang panjang; bagian atas pantai memberi ruang berjalan dan mengamati lintasan kuda bila beroperasi.",
    "rules": "Jaga jarak dari ombak dan beri lintasan kosong jika ada kuda lewat.",
    "stay": "Gunakan Pasirian sebagai basis bila berkunjung ke Watu Pecak dan salah satu pantai tetangga.",
    "faqs": [
      {
        "q": "Apa pilihan untuk pengunjung yang tidak ingin naik kuda?",
        "a": "Jalan kaki di pasir bagian atas lalu kembali melalui akses Krajan Dua."
      },
      {
        "q": "Di mana berhenti untuk memotret kelompok?",
        "a": "Pilih bagian kering di luar lintasan kuda dan tetap bisa melihat ombak."
      }
    ]
  },
  "pantai-bambang": {
    "highlights": "Kerikil yang dibentuk aliran dan ombak memberi latar dekat, sementara siluet bukit menandai lanskap pantai di sisi belakang.",
    "rules": "Jaga jarak dari tepian air saat melihat kerikil. Tinggalkan batu di lokasi untuk dinikmati pengunjung berikutnya.",
    "stay": "Pasirian memudahkan perjalanan darat ke Bago dan destinasi pesisir lain.",
    "faqs": [
      {
        "q": "Apa yang dicari saat memotret detail pasir?",
        "a": "Cari peralihan dari pasir ke kerikil di bagian atas yang kering."
      },
      {
        "q": "Apakah aksesnya sama dengan Pantai Watu Pecak?",
        "a": "Pantai Bambang diakses lewat Bago; Watu Pecak memakai jalur Selok Awar-Awar."
      }
    ]
  },
  "pantai-wotgalih": {
    "highlights": "Papan Pantai Mbah Drajid menandai jalan masuk. Vegetasi dan bentang pasir terbuka memudahkan orientasi sebelum berjalan.",
    "rules": "Gunakan papan nama sebagai titik berkumpul kembali dan tetap di sisi yang jauh dari ombak saat angin menguat.",
    "stay": "Yosowilangun menjadi pilihan basis untuk kunjungan ke pesisir Wotgalih.",
    "faqs": [
      {
        "q": "Apa yang sebaiknya dibawa untuk berjalan di pantai?",
        "a": "Bawa air minum, pelindung matahari, dan alas kaki untuk pasir yang panas."
      },
      {
        "q": "Bagaimana agar mudah menemukan jalan pulang dari pasir?",
        "a": "Tetap dalam jarak pandang papan nama atau akses masuk yang sudah dipilih."
      }
    ]
  },
  "ranu-bedali": {
    "highlights": "Dari atas terlihat lereng curam yang mengurung danau; bentuk kawah lebih mudah dilihat dari tepi atas daripada dari dasar.",
    "rules": "Gunakan titik yang stabil di atas dan jangan memilih jalan pintas turun lereng.",
    "stay": "Ranuyoso atau Klakah sesuai untuk perjalanan yang memasangkan Bedali dengan danau lain.",
    "faqs": [
      {
        "q": "Apakah perlu mendaki atau turun untuk foto utama?",
        "a": "Pemandangan cekungan dapat dilihat dari titik pandang atas di Ranubedali."
      },
      {
        "q": "Apa pembeda rute dari Ranu Klakah?",
        "a": "Bedali dicapai dari arah Gunung Cilik, Ranubedali. Ranu Klakah menggunakan tepian Tegalrandu."
      }
    ]
  },
  "ranu-klakah": {
    "highlights": "Gunung Lemongan menjadi latar di belakang air danau, sementara tepian memperlihatkan penggunaan danau oleh warga.",
    "rules": "Beri ruang di titik aktivitas warga dan gunakan tepian publik untuk berhenti.",
    "stay": "Gunakan Klakah sebagai basis bila menyusun rute Ranu Klakah, Pakis dan Bedali.",
    "faqs": [
      {
        "q": "Apa yang menarik difoto dari Tegalrandu?",
        "a": "Cari sudut yang memasukkan garis tepian dan Gunung Lemongan dalam satu bingkai."
      },
      {
        "q": "Apakah bisa menjadikan satu pin untuk tiga danau?",
        "a": "Gunakan pin masing-masing karena jalur kedatangan dan titik pandangnya berbeda."
      }
    ]
  },
  "ranu-pakis": {
    "highlights": "Titik pandang yang lebih tinggi memberi garis utuh tepian yang melengkung; sisi dekat memberi konteks permukiman dan kegiatan warga.",
    "rules": "Tanyakan batas parkir sebelum menuju tepi dan gunakan titik pandang yang kering setelah hujan.",
    "stay": "Klakah cocok untuk perjalanan harian ke Pakis dan ke tepian Ranu Klakah.",
    "faqs": [
      {
        "q": "Di mana bersantai setelah berjalan?",
        "a": "Tanyakan area istirahat yang dikelola warga dan ikuti jalur yang ditunjukkan."
      },
      {
        "q": "Apakah pemandangan danau terlihat dari atas?",
        "a": "Ya, pilih titik pandang yang lebih tinggi agar lengkung tepian dan bukit terlihat bersamaan."
      }
    ]
  },
  "view-point-bantengan": {
    "highlights": "Lereng terbuka di daerah Ranupani memberi garis pandang ke kaldera Bromo ketika kabut terangkat.",
    "rules": "Berhenti hanya di area aman yang ditunjukkan narahubung desa dan hindari bahu jalan sempit.",
    "stay": "Pilih Ranupani sebagai basis agar mudah bertanya arah ke Desa Wisata sebelum berangkat.",
    "faqs": [
      {
        "q": "Apa patokan agar tidak menuju lokasi Bantengan lain?",
        "a": "Cari melalui Desa Wisata Ranupani, Senduro, dan tanyakan titik henti yang mereka gunakan."
      },
      {
        "q": "Apakah bisa melihat kaldera saat kabut tebal?",
        "a": "Tunggu hanya di area aman; bila jarak pandang tetap pendek lanjutkan perjalanan melalui jalur yang dibuka."
      }
    ]
  },
  "bumi-perkemahan-glagah-arum": {
    "highlights": "Lapangan petak tenda dan jalur internal membuat ruang terbuka mudah dipahami sebelum membawa perlengkapan dari pintu.",
    "rules": "Datang saat terang untuk mengecek petak, jalur keluar, titik air dan posisi tenda terhadap angin.",
    "stay": "Bermalam di petak yang dipesan melalui pengelola atau pilih Senduro sebagai basis kunjungan siang.",
    "faqs": [
      {
        "q": "Perlukah pesan petak sebelum membawa tenda?",
        "a": "Tanyakan ketersediaan, tarif, dan aturan jam masuk kepada pengelola sebelum berangkat."
      },
      {
        "q": "Apa yang diperiksa setelah mendapat nomor petak?",
        "a": "Kenali akses keluar, titik air, toilet dan jalur membawa barang sebelum gelap."
      }
    ]
  },
  "air-terjun-watu-lapis": {
    "highlights": "Deret lapisan batu terlihat di sisi jatuhan air setelah melewati kebun kopi Pasrujambe.",
    "rules": "Jika hujan di hulu, hindari turun ke aliran; tetap pada jalur kebun yang dibuka warga.",
    "stay": "Pasrujambe atau pusat Lumajang bisa dijadikan basis sebelum menuju Tawonsongo pada pagi hari.",
    "faqs": [
      {
        "q": "Bisakah memakai sepatu biasa?",
        "a": "Pilih tapak yang mencengkeram tanah kebun dan batu basah, terutama setelah hujan."
      },
      {
        "q": "Mengapa perlu memastikan titik parkir dengan warga?",
        "a": "Pin air terjun berada di tujuan akhir, sementara kendaraan berhenti sebelum jalur kebun."
      }
    ]
  }
};

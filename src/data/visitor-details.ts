import type { TopicFaq } from "./topics";

interface VisitorDetails {
  overview: string;
  tip: string;
  steps: string[];
  faq: TopicFaq;
  management?: { name: string; source: string };
  contact?: string;
  contactSource?: string;
}

export const visitorDetails: Partial<Record<string, VisitorDetails>> = {
  "kabut-pelangi": {
    overview: "Tebing dan pepohonan membingkai air terjun di lembah Pronojiwo; percikan air menjadi unsur paling dekat saat dilihat dari jalur yang dibuka.",
    tip: "Datang pada awal jam kunjung dan tanyakan batas turun di loket. Pegang kamera dari bagian jalur yang kering.",
    steps: [
      "Mulai di pintu Kabut Pelangi di Pronojiwo",
      "Ikuti petunjuk petugas ke titik pandang tebing",
      "Naik kembali sebelum batas waktu yang diberikan loket"
    ],
    faq: { q: "Apakah tiket Tumpak Sewu berlaku di Kabut Pelangi?", a: "Kabut Pelangi memiliki pembelian tiket tersendiri di lokasi." },
  },
  "ranu-regulo": {
    overview: "Danau ini berada di kawasan taman nasional dekat Ranu Pani. Pepohonan rapat di belakang tepian membuat skala dan bentuk danau mudah dibaca dari jalur pejalan kaki.",
    tip: "Datang dengan jaket ringan. Gunakan tepian kering untuk mengamati pantulan hutan sebelum melanjutkan putaran pendek.",
    steps: [
      "Mulai dari kawasan Ranu Pani",
      "Ikuti sambungan pejalan kaki menuju Regulo",
      "Berhenti di tepian yang dibuka sebelum kembali melalui jalur masuk"
    ],
    faq: { q: "Di mana sebaiknya mulai jika berangkat dengan mobil?", a: "Jadikan Ranu Pani titik kedatangan, lalu tanyakan arah jalur pejalan kaki kepada petugas." },
  },
  "ranu-kumbolo": {
    overview: "Cekungan danau di jalur Semeru dikelilingi lereng dan jalur pendakian. Bentuknya terlihat paling jelas dari jalur resmi saat mendekati tepi danau.",
    tip: "Selesaikan izin sebelum mendaki dan siapkan perlengkapan sesuai arahan taman nasional, termasuk lapisan hangat untuk istirahat di tepi danau.",
    steps: [
      "Daftar di pos Ranupani",
      "Ikuti jalur pendakian yang dibuka hingga titik pandang danau",
      "Kembali atau bermalam hanya sesuai batas izin"
    ],
    faq: { q: "Bisakah kunjungan ke danau diputuskan setelah tiba di pos?", a: "Periksa lebih dahulu kuota, izin, dan status jalur yang diumumkan pengelola." },
  },
  "ranu-darungan": {
    overview: "Linggo Rekisi adalah nama lain danau berbalut hutan ini. Orchidarium yang diresmikan pada 2022 memperkenalkan upaya konservasi anggrek di kawasan Darungan.",
    tip: "Gunakan teropong di titik pengamatan burung agar dapat melihat satwa dari jalur tanpa mendekati semak atau pohon tempatnya bertengger.",
    steps: [
      "Temui petugas di akses Dusun Darungan",
      "Ikuti jalur konservasi yang dibuka",
      "Kembali dari tepian danau melalui titik pengamatan"
    ],
    faq: { q: "Apakah area konservasi dapat dimasuki bebas?", a: "Ikuti arahan petugas mengenai jalur dan bagian Orchidarium yang terbuka." },
  },
  "gunung-wayang": {
    overview: "Bukit ini menjadi tujuan pendakian singkat di Sumberwuluh. Bentang punggung bukit memberi lapisan depan saat Semeru tampak dari titik pandang.",
    tip: "Bawa air dan gunakan sepatu dengan tapak yang mencengkeram, terutama ketika tanah masih basah setelah hujan.",
    steps: [
      "Temukan pintu di samping menara sebelum puncak Sawur",
      "Mulai mendaki dari jalur yang ditunjuk petugas",
      "Turun lewat jalur yang sama sebelum gelap"
    ],
    faq: { q: "Apakah Gunung Wayang sama dengan pos Gunung Sawur?", a: "Gunung Sawur menjadi patokan akses. Ambil pintu jalur Gunung Wayang di dekat menara." },
    contact: "SISParnas mencantumkan Samsul Arifin sebagai narahubung lokasi.",
    contactSource: "https://sisparnas.kemenpar.go.id/p/59234",
  },
  "pura-mandara-giri": {
    overview: "Gerbang bata merah Candi Waringin Lawang mengingatkan pada arsitektur Majapahit. Susunan madya mandala dan utama mandala memperlihatkan fungsi tiap pelataran dalam kegiatan ibadah.",
    tip: "Kenakan pakaian sopan dan beri jalan bagi prosesi. Dari halaman luar perhatikan susunan bata tanpa mengganggu umat yang datang.",
    steps: [
      "Mulai dari gerbang di Jalan Serma Dohir",
      "Lihat pelataran luar dan ikuti batas yang ditetapkan untuk pengunjung",
      "Kembali ke gerbang sebelum melintasi jalur prosesi"
    ],
    faq: { q: "Apakah boleh memotret saat upacara?", a: "Minta izin petugas dan umat yang bersangkutan. Ambil gambar dari area luar yang diperbolehkan." },
    contact: "Petugas pura mengarahkan akses pelataran dan kegiatan pengunjung selama upacara.",
  },
  "coban-sriti": {
    overview: "Sebutan Coban Wolu mengingatkan pada kisah jalur lama yang menyeberangi Sungai Glidik. Dua aliran di tebing paling mudah dicerna sebagai satu pemandangan dari titik pandang yang stabil.",
    tip: "Pilih akses Jogokereng jika berangkat ke sisi Tamanayu. Tanyakan kondisi jalur sebelum berjalan di dekat tebing.",
    steps: [
      "Belok menuju Jogokereng dari jalan utama Pronojiwo",
      "Tanyakan jalur terbuka di titik parkir",
      "Nikmati kedua aliran dari titik pandang lalu kembali melalui jalur masuk"
    ],
    faq: { q: "Apakah titik pandang Kalibening memakai akses yang sama?", a: "Kalibening dan Jogokereng berada di sisi yang berbeda. Gunakan penunjuk Tamanayu untuk rute panduan ini." },
    contact: "Mintalah petunjuk jalur yang dibuka di titik kedatangan Jogokereng.",
  },
  "sumber-telu": {
    overview: "Nama Telu merujuk pada tiga pancuran. Di Mulyoarjo, jalan kebun salak mengantar pengunjung ke susunan batu dan aliran di tebing rendah.",
    tip: "Gunakan alas kaki yang mencengkeram batu basah. Untuk foto ketiga aliran, berdirilah di jalur kering dan gunakan sudut yang cukup lebar.",
    steps: [
      "Mulai dari sekitar lapangan desa",
      "Lanjutkan dengan berjalan kaki melalui kebun salak",
      "Kembali lewat jalan masuk setelah melihat pancuran"
    ],
    faq: { q: "Bisakah langsung turun ke Kapas Biru dari sini?", a: "Untuk Kapas Biru, gunakan petunjuk masuk tersendiri dan tanyakan kondisi jalur turun." },
    contact: "Tanyakan titik parkir dan jalur kebun kepada petugas atau warga Mulyoarjo.",
  },
  "tirtosari-view": {
    overview: "Mata air Penanggal berkembang dari kolam pemancingan menjadi tempat rekreasi desa. Kolam, rumpun bambu, dan tempat foto bawah air memberi pilihan selain berenang biasa.",
    tip: "Bawa pakaian ganti dan tanyakan jadwal foto bawah air sebelum masuk kolam, agar bisa memilih kegiatan sejak tiba.",
    steps: [
      "Masuk dari Dusun Sumbersari",
      "Tanyakan aturan kolam dan layanan foto di loket",
      "Kembali ke area luar melalui jalur kolam yang ditetapkan"
    ],
    faq: { q: "Apakah kegiatan foto bawah air perlu diatur di loket?", a: "Tanyakan jadwal dan biaya layanan kepada pengelola sebelum masuk kolam." },
  },
  "tirtowono": {
    overview: "Pemandian Jarit mempertemukan halaman berpohon, kolam dengan variasi kedalaman, dan gazebo untuk beristirahat. Kolam dan area duduk dapat dikenali sebelum memilih tempat berenang.",
    tip: "Untuk kunjungan keluarga, pilih gazebo yang dekat dengan kolam anak dan periksa kedalaman di tepi sebelum masuk.",
    steps: [
      "Masuk dari jalan raya di Kebonsari",
      "Cari gazebo atau tempat berkumpul di area kolam",
      "Pilih kolam sesuai kedalaman sebelum kembali ke halaman"
    ],
    faq: { q: "Apa patokan jalan untuk membedakan pemandian ini dari Tirtosari?", a: "Tirtowono berada di Jarit. Tirtosari View berada di Penanggal." },
    contact: "Loket di pintu Kebonsari menjadi tempat menanyakan akses dan aturan kolam.",
  },
  "air-terjun-manggisan": {
    overview: "Jalur Kandangan melewati kawasan perkebunan menuju hutan. Aliran jatuh di dinding batu dan membentuk kolam alami di bawahnya.",
    tip: "Bawa air dari desa, gunakan alas kaki berdaya cengkeram, dan tanyakan kondisi penyeberangan kepada warga sebelum meninggalkan parkir.",
    steps: [
      "Cari awal jalur dari Desa Kandangan",
      "Ikuti setapak melalui hutan dan penyeberangan yang dibuka",
      "Kembali dari titik pandang sebelum debit air meningkat"
    ],
    faq: { q: "Bagian perjalanan mana yang harus ditempuh dengan berjalan kaki?", a: "Setelah batas jalan kendaraan di Kandangan, lanjutkan dengan berjalan kaki menuju hutan dan air terjun." },
  },
  "ranu-pane": {
    overview: "Danau dan kebun di sekitarnya memperlihatkan hubungan antara kehidupan desa Tengger dan kawasan Semeru. Dari tepi, perubahan batas lumpur dan vegetasi juga memperlihatkan pendangkalan yang dilaporkan di Ranupani.",
    tip: "Lihat danau dari jalur tepi yang dibuka. Hindari berjalan di sedimen lunak meski permukaannya terlihat kering.",
    steps: [
      "Datang melalui Desa Ranupani",
      "Masuk dari gerbang danau dan ikuti tepi yang dibuka",
      "Kembali ke jalan desa sebelum menuju danau lain"
    ],
    faq: { q: "Bisakah mampir ke Ranu Regulo setelah melihat Ranu Pane?", a: "Bisa mengikuti sambungan pejalan kaki dari kawasan desa sesuai arahan petugas." },
  },
  "puncak-b29-argosari": {
    overview: "Julukan negeri di atas awan muncul dari awan rendah yang kadang terlihat dari bukit Argosari. Amati garis punggung pegunungan sebelum dan sesudah lembah tertutup kabut.",
    tip: "Jika berangkat sebelum matahari terbit, siapkan jaket dan lampu. Periksa kendaraan dan aturan ruas terakhir di Argosari.",
    steps: [
      "Ikuti jalan Senduro menuju Argosari",
      "Tanyakan pilihan ojek atau tempat parkir untuk ruas akhir",
      "Pilih titik pandang di puncak lalu turun sebelum kabut menebal"
    ],
    faq: { q: "Apakah seluruh jalan menuju puncak cocok untuk mobil?", a: "Tanyakan kondisi dan batas kendaraan di Argosari, lalu ikuti pilihan akses yang ditunjukkan petugas." },
    contact: "Mulai dari petugas di Desa Argosari untuk informasi parkir dan ruas akhir menuju puncak.",
  },
  "pemandian-selokambang": {
    overview: "Kolam Selokambang mengikuti lanskap mata air dan pepohonan, dengan air terbuka yang memberi karakter berbeda dari kolam tertutup.",
    tip: "Pilih jalur teduh untuk berjalan sebelum berenang. Saat bersama anak, cek kedalaman dan tangga masuk dengan petugas kolam.",
    steps: [
      "Masuk melalui Jalan Selo Kambang",
      "Kenali loket dan area duduk di tepi",
      "Gunakan tangga yang ditetapkan untuk masuk dan keluar kolam"
    ],
    faq: { q: "Apakah kendaraan roda empat dapat menuju kawasan?", a: "Ruas akses beraspal dari arah pusat Lumajang dapat dilalui mobil dan sepeda motor." },
    contact: "Hubungi loket Selokambang untuk informasi penggunaan kolam dan layanan kunjungan.",
  },
  "kawasan-situs-biting": {
    overview: "Sisa benteng bata di Kutorenon menunjukkan cara kawasan lama dilindungi. Susunan dinding yang masih tersambung, bata lepas, dan kedekatan dengan aliran sungai memberi tiga petunjuk untuk membaca tapak.",
    tip: "Lihat penampang dan arah dinding dari jalur. Jangan mengambil atau menggeser bata, termasuk yang sudah terlepas.",
    steps: [
      "Masuk melalui Kutorenon dekat Kali Letjari",
      "Cari bagian dinding yang terbuka untuk dilihat",
      "Kembali di jalur yang sama tanpa masuk ke lahan warga"
    ],
    faq: { q: "Apakah situs ini cocok dipasangkan dengan Museum Daerah?", a: "Museum memberi konteks koleksi dan sejarah daerah, lalu Situs Biting menunjukkan peninggalannya di lapangan." },
    contact: "Untuk akses bagian benteng, tanyakan kepada juru pelihara saat tiba di Kutorenon.",
  },
  "candi-gedung-putri": {
    overview: "Sisa bata di Selorejo membantu memperkirakan letak bangunan lama di tengah sawah. Nama Gedong Putri diwariskan melalui penamaan setempat.",
    tip: "Amati pola susunan bata tanpa menyentuhnya. Setelah hujan, ikuti jalan dusun agar tidak merusak pematang.",
    steps: [
      "Masuk dari Desa Kloposawit menuju Selorejo",
      "Gunakan akses yang ditunjukkan warga di tepi sawah",
      "Perhatikan susunan bata dari luar lalu kembali ke jalan dusun"
    ],
    faq: { q: "Dari mana melihat struktur tanpa merusak tinggalan?", a: "Tetap di luar susunan bata dan gunakan jalur yang ditunjukkan warga." },
    contact: "Tanyakan jalur yang dapat dilalui kepada warga Selorejo sebelum melintasi sawah.",
  },
  "alun-alun-lumajang": {
    overview: "Lapangan pusat kota ini diapit trotoar dan pepohonan. Jalur mengelilingi ruang terbuka memperlihatkan hubungan antara taman, jalan kota, dan kegiatan warga.",
    tip: "Datang sore untuk berjalan lewat bagian yang teduh. Jika ada acara, ikuti jalur tepi yang masih dibuka.",
    steps: [
      "Mulai dari trotoar Jalan Alun-Alun Utara",
      "Kelilingi lapangan lewat jalur pejalan kaki",
      "Gunakan penyeberangan sebelum melanjutkan ke ruas pusat kota"
    ],
    faq: { q: "Dari sisi mana paling praktis mulai berjalan?", a: "Mulai dari sisi Jalan Alun-Alun Utara dan ikuti trotoar menuju sudut lapangan." },
    contact: "Dinas Lingkungan Hidup Kabupaten Lumajang mengajak warga menjaga kebersihan ruang publik ini.",
    contactSource: "https://portalberita.lumajangkab.go.id/main/baca/aXGOgpVy",
  },
  "tumpak-selo": {
    overview: "Wisata desa Petahunan menempatkan lintasan mini tubing di aliran sungai yang dinaungi bambu. Titik naik dan keluar menentukan cara menikmati lintasan dan cara melihatnya dari darat.",
    tip: "Tanyakan kondisi aliran dan batas usia kepada petugas sebelum menyewa ban. Dari darat, lihat lintasan dari jalur kering.",
    steps: [
      "Cari penyewaan ban dekat area masuk",
      "Tanyakan titik naik, arus, dan titik akhir",
      "Keluar di titik yang diarahkan petugas lalu kembali ke parkir"
    ],
    faq: { q: "Apakah parkir dan sewa ban termasuk biaya masuk?", a: "Visit Lumajang mencatat biaya parkir dan sewa ban terpisah. Gunakan tarif yang ditampilkan pengelola." },
  },
  "hutan-bambu-sumbermujur": {
    overview: "Rumpun bambu tumbuh rapat di kawasan konservasi mata air Sumbermujur. Perhatikan perubahan cahaya dari jalan desa menuju lorong batang bambu.",
    tip: "Mulai dari jalur di bawah rumpun saat tanah masih kering. Siapkan uang tunai untuk loket sebagaimana dicatat SISParnas.",
    steps: [
      "Masuk dari pintu wisata di Sumbermujur",
      "Ikuti jalur teduh menuju bagian rumpun yang rapat",
      "Lanjut ke area kolam melalui jalur yang disediakan"
    ],
    faq: { q: "Apakah pembelian tiket dilakukan di lokasi?", a: "SISParnas mencatat tiket tersedia langsung di lokasi dengan pembayaran tunai." },
    management: { name: "Pokdarwis Sabuk Semeru", source: "https://www.detik.com/jatim/wisata/d-8244344/pesona-hutan-bambu-sumbermujur-di-kaki-gunung-semeru-yang-rimbun" },
  },
  "museum-daerah-lumajang": {
    overview: "Museum didirikan Pemerintah Kabupaten Lumajang untuk memperkenalkan perkembangan kebudayaan setempat. Keterangan ruang pamer membantu menghubungkan koleksi dengan situs yang masih dapat dikunjungi.",
    tip: "Baca kartu koleksi sebelum memilih ruang berikutnya. Catat nama situs yang ingin dilihat langsung, termasuk Biting jika sedang merencanakan perjalanan sejarah.",
    steps: [
      "Masuk melalui Kawasan Wonorejo Terpadu",
      "Mulai dari meja penerimaan dan ikuti urutan ruang",
      "Tanyakan aturan foto sebelum memotret koleksi"
    ],
    faq: { q: "Apakah boleh memakai lampu kilat di ruang pamer?", a: "Ikuti aturan yang ditampilkan di ruang atau tanyakan izin petugas sebelum memotret." },
    management: { name: "Dinas Pendidikan dan Kebudayaan Kabupaten Lumajang", source: "https://museum.kemenbud.go.id/museum/profile/museum%2Bdaerah%2Bkabupaten%2Blumajang" },
  },
  "pantai-dampar": {
    overview: "Pasir hitam, tebing, dan mulut goa membentuk garis pesisir Dampar. Dari area kering, amati bagaimana gelombang menyentuh kaki tebing tanpa mendekati goa.",
    tip: "Tanyakan kondisi jalan berbatu dan air pasang sebelum berangkat dari Bades. Pilih sudut yang tetap dapat ditinggalkan saat gelombang naik.",
    steps: [
      "Masuk dari arah Dusun Dampar",
      "Berjalan hanya di pasir kering atau titik pandang atas",
      "Kembali ke akses masuk ketika ombak mulai mendekat"
    ],
    faq: { q: "Apakah goa boleh dimasuki saat air naik?", a: "Tetap di luar ketika gelombang mencapai mulut goa, dan ikuti petunjuk setempat." },
    contact: "Tanyakan kondisi akses pantai kepada warga Dusun Dampar sebelum melanjutkan dari Bades.",
  },
  "pantai-watu-pecak": {
    overview: "Watu Pecak memiliki bentang pasir gelap yang lebar di Selok Awar-Awar. Amati perubahan garis busa di sepanjang pantai dari luar jangkauan ombak.",
    tip: "Pilih jalur pasir bagian atas untuk berjalan. Jika layanan berkuda beroperasi, berdirilah jauh dari lintasan saat memotret.",
    steps: [
      "Masuk dari Krajan Dua",
      "Jalan di bagian atas pantai",
      "Kembali dari titik yang tetap terlihat jelas dari akses keluar"
    ],
    faq: { q: "Apa yang perlu dicek sebelum memilih naik kuda?", a: "Tanyakan harga, rute, dan aturan keselamatan kepada penyedia di lokasi." },
    management: { name: "Pemerintah Kabupaten Lumajang", source: "https://visitlumajang.com/eksotisme-pantai-di-jalur-lintas-selatan-jls-lumajang/4827" },
  },
  "pantai-bambang": {
    overview: "Kerikil membulat dan pasir gelap menunjukkan kerja aliran dan gelombang di Pantai Bambang. Bukit di tepi kawasan memberi lapisan di belakang hamparan pantai.",
    tip: "Amati kerikil dari bagian yang kering. Hindari mengambil batu dan jangan berdiri membelakangi ombak saat membuat foto.",
    steps: [
      "Masuk melalui Rekasan di Desa Bago",
      "Berjalan dari parkir ke bagian pasir kering",
      "Amati perubahan tekstur ke kerikil lalu kembali"
    ],
    faq: { q: "Di bagian mana tekstur pantai paling mudah diamati?", a: "Cari peralihan pasir dan kerikil dari sisi atas pantai, jauh dari jangkauan air." },
    contact: "Gunakan arahan petugas setempat di akses pesisir Rekasan.",
  },
  "pantai-wotgalih": {
    overview: "Nama Pantai Mbah Drajid dipakai di pesisir Wotgalih. Papan nama dan tumbuhan pesisir membantu mengenali jalur masuk dari hamparan pasir yang terbuka.",
    tip: "Gunakan papan nama sebagai patokan bertemu. Berjalan dalam jarak pandang akses kembali, terutama ketika angin kencang.",
    steps: [
      "Masuk melalui jalan desa Wotgalih",
      "Kenali papan nama dan temukan pasir yang kering",
      "Kembali lewat jalur masuk sebelum angin atau ombak naik"
    ],
    faq: { q: "Nama mana yang perlu dimasukkan di peta?", a: "Gunakan Pantai Mbah Drajid Wotgalih, Yosowilangun, Lumajang." },
    contact: "Pemerintah Desa Wotgalih menangani sampah yang dikumpulkan dalam kegiatan bersih pantai Mbah Drajid.",
    contactSource: "https://lumajangkab.go.id/berita-opd/detail/3109",
  },
  "ranu-bedali": {
    overview: "Bentuk cekungan dan lereng curam terlihat dari bibir kawah Ranu Bedali. Cekungan ini memberi sudut pandang berbeda dari tepian Ranu Klakah.",
    tip: "Mulai dari titik pandang atas. Lihat perubahan warna lereng dan air tanpa turun ke jalur yang tidak dibuka.",
    steps: [
      "Masuk dari Gunung Cilik pada jalur Ranubedali",
      "Berhenti di sudut atas yang stabil",
      "Kembali melalui akses yang sama tanpa memotong lereng"
    ],
    faq: { q: "Bagaimana melihat danau jika tidak ingin turun?", a: "Pilih titik pandang atas, tempat permukaan danau terlihat bersama lereng yang mengelilinginya." },
    contact: "Tanyakan akses titik pandang kepada warga atau petugas di Desa Ranubedali.",
  },
  "ranu-klakah": {
    overview: "Catatan daerah menyebut Ranu Klakah telah dimanfaatkan sejak masa kolonial. Dari tepian Tegalrandu, Gunung Lemongan memberi latar yang menunjukkan hubungan danau dan lanskap vulkanik.",
    tip: "Gunakan tepian yang terbuka pada pagi hari dan beri ruang bagi kegiatan warga di sekitar danau.",
    steps: [
      "Masuk dari Dusun Jatian di Tegalrandu",
      "Pilih tepian dengan garis pandang ke Gunung Lemongan",
      "Kembali ke jalan permukiman sebelum berpindah danau"
    ],
    faq: { q: "Apakah Ranu Klakah dan Ranu Pakis memakai pintu yang sama?", a: "Masing-masing mempunyai tautan lokasi dan akses sendiri di Kecamatan Klakah." },
    contact: "Untuk informasi akses tepian, mulai dari petugas atau warga Dusun Jatian, Tegalrandu.",
  },
  "ranu-pakis": {
    overview: "Dari bagian yang lebih tinggi terlihat lengkung tepian dan perbukitan di sisi lain Ranu Pakis. Area istirahat yang dibuat warga memberi titik berhenti dekat danau.",
    tip: "Mulai dari titik pandang atas, lalu gunakan area istirahat yang ditunjukkan warga sebelum melanjutkan perjalanan.",
    steps: [
      "Cari akses danau di Kecamatan Klakah",
      "Tanyakan titik parkir dan jalur pandang",
      "Lihat lengkung tepian lalu kembali ke titik parkir"
    ],
    faq: { q: "Bagaimana jika jalan menuju danau licin?", a: "Pilih titik pandang yang bisa dicapai melalui jalur kering dan tanyakan kondisi pendekatan kepada warga." },
    contact: "Warga sekitar menyediakan area istirahat dan dapat mengarahkan pengunjung ke akses tepian.",
  },
  "view-point-bantengan": {
    overview: "Bantengan diperkenalkan Desa Wisata Ranupani sebagai titik melihat Kaldera Bromo. Bentang terbuka di kejauhan paling jelas saat kabut terangkat.",
    tip: "Datang ketika jarak pandang baik dan tanyakan titik berhenti kepada Desa Wisata Ranupani. Hindari berhenti di tikungan atau bahu jalan yang sempit.",
    steps: [
      "Mulai dari Ranupani dan tanyakan arah titik pandang",
      "Berhenti hanya di area yang ditunjuk",
      "Kembali ke jalur kendaraan setelah melihat kaldera"
    ],
    faq: { q: "Apakah pemandangan kaldera selalu terlihat?", a: "Kabut dapat menutup pandangan. Jika berhenti, tetap gunakan area pandang yang aman." },
    contact: "Desa Wisata Ranupani tercantum sebagai narahubung di Jadesta.",
  },
  "bumi-perkemahan-glagah-arum": {
    overview: "Lapangan terbuka di Kandangtepus memberi ruang untuk petak tenda dan pandangan ke Semeru. Pembagian petak dan jalur internal membuat lapangan mudah dibaca sebelum mendirikan tenda.",
    tip: "Cek petak, sumber air, dan jalur keluar saat masih terang. Simpan perlengkapan yang sering dipakai dekat pintu tenda.",
    steps: [
      "Lapor di pintu bumi perkemahan",
      "Kenali jalur keluar dan fasilitas sebelum mendirikan tenda",
      "Gunakan petak yang diarahkan petugas"
    ],
    faq: { q: "Apa yang perlu ditanyakan jika datang untuk kunjungan siang?", a: "Tanyakan akses kunjungan harian, area parkir, dan bagian lapangan yang boleh dilalui." },
    management: { name: "Pramuka Lumajang mengelola bumi perkemahan di lahan Perhutani.", source: "https://www.perhutani.co.id/wisata-bumi-perkemahan-glagah-arum-dikelola-pramuka-2/" },
  },
  "air-terjun-watu-lapis": {
    overview: "Air jatuh di lembah perkebunan kopi Pasrujambe. Deret lapisan batu menjadi titik pengamatan utama dari bagian jalur yang kering.",
    tip: "Bawa air sendiri dan gunakan alas kaki untuk tanah berbatu. Jika hujan di hulu, tanyakan kondisi aliran sebelum turun.",
    steps: [
      "Mulai dari akses Tawonsongo",
      "Ikuti setapak kebun yang diarahkan warga",
      "Lihat lapisan batu dari tempat kering dan kembali melalui jalur masuk"
    ],
    faq: { q: "Apakah titik peta berada di tempat parkir?", a: "Pin menunjukkan air terjun. Tanyakan titik parkir terakhir kepada warga sebelum meneruskan perjalanan dengan berjalan kaki." },
    contact: "Tanyakan akses jalur kebun dan titik parkir terakhir kepada warga Tawonsongo.",
  },
};

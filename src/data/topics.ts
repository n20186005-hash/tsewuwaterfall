import { newAttractionTopics } from './attractions';

// Registry panduan topik Tumpak Sewu — pola data-driven serupa kerisjambi.com / monastower.com.
// Satu-satunya sumber isi untuk halaman topik (/<slug>/). Semua konten netral, tanpa
// merek dagang, tanpa harga/ nama toko/ jadwal yang diada-adakan, dan menyertakan
// pengungkapan konflik sumber pada tiket (A4) serta jam buka (A5).
//
// Fakta yang dijadikan rujukan (diperiksa 19–28 Oktober 2026):
//  - SISPARNAS (Kemenparekraf): tiket Tumpak Sewu Rp10.000; Goa Tetes Rp5.000, 07.30–15.30;
//    Ranu Klakah/B29 masuk daftar sekitar.
//  - Jadesta (Desa Sidomulyo): tiket desa Rp100.000; desa BELUM memiliki homestay; kunjungan 2024
//    1.326.984; open trip desa ~Rp450.000; kontak desa 085233272411.
//  - Google Maps (19 Okt 2026): jam 07.00–15.00; penilaian 4,8/9.969 (bukan penilaian kami).
//  - Kapas Biru: sumber terbuka (belum ada halaman tarif resmi) ~Rp5.000–10.000, 30–40 menit dari
//    Tumpak Sewu, titik awal dekat Warung Mbak Juara.
//  - Gunung Semeru: gunung berapi aktif — rujuk PVMBG/MAGMA, bukan tebakan.

export type TopicGroup =
  | 'akses'
  | 'waktu'
  | 'biaya'
  | 'aman'
  | 'transport'
  | 'sekitar'
  | 'rencana';

export interface TopicSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface Topic {
  slug: string;
  group: TopicGroup;
  title: string;
  description: string;
  h1: string;
  lead: string;
  updated: string;
  sections: TopicSection[];
  faqs: TopicFaq[];
  related: string[];
}

export const TOPIC_GROUP_LABELS: Record<TopicGroup, string> = {
  akses: 'Pintu & Rute',
  waktu: 'Waktu & Cuaca',
  biaya: 'Biaya',
  aman: 'Keselamatan & Persiapan',
  transport: 'Transportasi',
  sekitar: 'Sekitar & Fasilitas',
  rencana: 'Rencana Perjalanan'
};

export const TOPICS: Topic[] = [
  ...newAttractionTopics,
  {
    slug: 'lumajang-travel-map',
    group: 'rencana',
    title: 'Peta Tumpak Sewu dan Lumajang dalam 5 Rute',
    description: 'Pilih satu dari lima rute Lumajang. Bandingkan waktu ke panorama Tumpak Sewu, tiga danau, situs sejarah, wisata keluarga dan desa.',
    h1: 'Peta Tumpak Sewu dan Lumajang dalam 5 Rute',
    lead: 'Untuk melihat tirai air dari atas, pilih B dan bermalam di Pronojiwo. Dari kota, pilih A untuk sejarah atau D bersama anak. Sisihkan hari lain untuk tiga danau di utara (C) atau sawah Candipuro (E).',
    updated: '29 Desember 2026',
    sections: [],
    faqs: [
      { q: 'Cukupkah setengah hari di Tumpak Sewu?', a: 'Dari Sidomulyo, cukup untuk singgah di desa dan melihat panorama atas bila dibuka. Lewati Sumber Telu jika harus mengejar kendaraan pulang.' },
      { q: 'Apakah tiket panorama mencakup jalur bawah?', a: 'Jangan menganggapnya satu paket. Tanyakan cakupan tiket dan izin setiap jalur di loket. Jalur bawah bisa ditutup meski panorama menerima pengunjung.' },
      { q: 'Bisa berangkat tanpa mobil sendiri?', a: 'Bisa dengan mengatur kendaraan lokal pulang pergi. Sepakati waktu tunggu dan titik jemput di tiap desa sebelum berangkat. Jangan mengandalkan pesanan mendadak dari tepi danau.' },
      { q: 'Ke mana bersama anak saat hujan?', a: 'Jika perjalanan kota masih memungkinkan, cek apakah Museum Daerah menerima kunjungan. Batalkan kolam saat petir dan jangan membawa anak turun ke lembah.' }
    ],
    related: ['panorama-vs-lembah', 'saat-hujan', 'akses-anak-lansia', 'dari-lumajang']
  },
  // ---------- A. Akses & Rute ----------
  {
    slug: 'perbedaan-pintu-lumajang-malang',
    group: 'akses',
    title: 'Perbedaan Pintu Tumpak Sewu: Lumajang vs Malang',
    description:
      'Beda pintu masuk Tumpak Sewu sisi Lumajang dan sisi Malang (Coban Sewu): jarak, pengelola, pemandangan, dan mana yang dipilih pemula.',
    h1: 'Pintu Lumajang atau Pintu Malang?',
    lead: 'Tumpak Sewu dapat dijangkau dari dua sisi desa yang berbeda—sisi Lumajang dan sisi Malang (sering disebut Coban Sewu). Keduanya berjarak sekitar 1 km, tetapi pengelola, titik turun, dan cakupan pemandangan tidak sama.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Dua desa, dua akses',
        paragraphs: [
          'Sisi Lumajang berada di Desa Sidomulyo, Kecamatan Pronojiwo. Sisi Malang (Coban Sewu) berada di area yang dikelola pihak berbeda di seberang lembah. Jarak antar dua titik masuk diperkirakan sekitar 1 km, namun waktu tempuh dan rute jalannya tidak identik.',
          'Jangan menganggap satu tiket atau satu pengelola berlaku untuk kedua sisi. Konfirmasikan pintu mana yang akan Anda gunakan sebelum membeli tiket atau menyewa pemandu.'
        ]
      },
      {
        heading: 'Mana yang dipilih pemula?',
        bullets: [
          'Pintu Lumajang (Sidomulyo): titik yang umum dirujuk panduan ini; cocok sebagai titik awal membaca panorama dan menanyakan status lembah.',
          'Pintu Malang (Coban Sewu): cakupan dan aturan dikelola pihak berbeda; tanyakan status buka, tarif, dan apakah turun ke lembah diizinkan.'
        ],
        callout:
          'Panduan ini tidak menetapkan bahwa satu pintu "lebih resmi" dari yang lain. Pilih berdasarkan rute perjalanan Anda dan konfirmasi langsung di lokasi.'
      }
    ],
    faqs: [
      {
        q: 'Apakah saya bisa pindah pintu dengan tiket yang sama?',
        a: 'Jangan mengasumsikan. Kesepakatan historis 24 Desember 2024 membahas koordinasi pungutan, tetapi bukan jaminan satu tarif lintas pintu pada 2026. Tanyakan di loket pintu yang Anda pilih.'
      },
      {
        q: 'Pintu mana yang lebih dekat ke parkir?',
        a: 'Ketersediaan dan jarak parkir belum diverifikasi panduan ini. Konfirmasikan area parkir beserta tarifnya kepada petugas di pintu yang Anda tuju.'
      }
    ],
    related: ['lokasi', 'tiket-masuk', 'turun-ke-lembah']
  },
  {
    slug: 'turun-ke-lembah',
    group: 'akses',
    title: 'Turun ke Lembah Tumpak Sewu: Rute & Kesulitan',
    description:
      'Rute turun ke dasar lembah Tumpak Sewu: durasi, kondisi curam dan licin, apakah butuh pemandu, dan kapan sebaiknya tidak turun.',
    h1: 'Turun ke Lembah Tumpak Sewu',
    lead: 'Jalur menuju dasar lembah menawarkan sudut pandang paling dekat dengan tirai air, tetapi menuntut kondisi fisik dan kehati-hatian. Akses tidak selalu dibuka.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Kondisi jalur',
        paragraphs: [
          'Jalur lembah umumnya curam, basah, dan licin, serta dapat bersinggungan dengan aliran air. Perkiraan waktu turun–naik bervariasi tergantung kondisi dan fisik; panduan ini tidak menjamin durasi tetap.',
          'Jangan turun berdasarkan foto atau jam buka area panorama saja. Petugas dapat membatasi akses lembah meskipun area atas dibuka.'
        ]
      },
      {
        heading: 'Sebelum memutuskan turun',
        bullets: [
          'Konfirmasikan status buka lembah kepada petugas di hari kunjungan.',
          'Cek cuaca dan debit air; hindari turun saat hujan deras atau pijakan tergenang.',
          'Gunakan alas kaki dengan cengkeraman baik dan siapkan pelindung perangkat.'
        ],
        callout:
          'Pemandu tidak menggantikan penutupan atau batas akses. Kehadiran pemandu pun tidak menjamin jalur tertentu sedang terbuka.'
      }
    ],
    faqs: [
      {
        q: 'Berapa lama turun ke lembah?',
        a: 'Tidak ada durasi tetap yang dijamin. Sesuaikan dengan kondisi jalur, cuaca, dan kebugaran; rencanakan waktu kembali sebelum area tutup.'
      },
      {
        q: 'Apakah wajib pakai pemandu?',
        a: 'Kewajiban pemandu untuk rute tertentu belum diverifikasi. Tanyakan kepada petugas untuk area yang benar-benar akan dikunjungi.'
      }
    ],
    related: ['panorama-vs-lembah', 'pemandu-lokal', 'perlengkapan', 'keselamatan']
  },
  {
    slug: 'panorama-vs-lembah',
    group: 'akses',
    title: 'Panorama Atas vs Lembah Tumpak Sewu',
    description:
      'Beda menikmati Tumpak Sewu dari area panorama atas dan turun ke lembah: pemandangan, tenaga, waktu, dan apakah satu tiket mencakup keduanya.',
    h1: 'Panorama Atas atau Lembah?',
    lead: 'Anda dapat menikmati Tumpak Sewu dari area panorama atas, atau turun menuju dasar lembah. Keduanya adalah cakupan akses berbeda, bukan satu paket otomatis.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Panorama atas',
        paragraphs: [
          'Area ini fokus pada komposisi tirai air dan lembah dari ketinggian. Cocok untuk pengunjung yang ingin melihat lanskap tanpa menuruni jalur curam.',
          'Konfirmasikan titik masuk, kondisi tangga, dan pembatas; jangan menganggap semua titik pandang bebas hambatan untuk setiap kebutuhan mobilitas.'
        ]
      },
      {
        heading: 'Lembah',
        paragraphs: [
          'Turun ke lembah butuh konfirmasi terpisah mengenai status buka, cuaca, dan perjalanan kembali. Jalur menuntut fisik lebih besar.'
        ],
        callout:
          'Jangan menganggap tiket panorama otomatis mencakup akses lembah. Tanyakan cakupan area kepada petugas di loket.'
      }
    ],
    faqs: [
      {
        q: 'Apakah satu tiket untuk dua area?',
        a: 'Jangan mengasumsikan. Tanyakan kategori pengunjung dan area yang tercakup dalam tiket sebelum membayar.'
      },
      {
        q: 'Mana yang lebih cocok untuk keluarga?',
        a: 'Panorama atas umumnya lebih ringan, tetapi tetap konfirmasikan tangga dan pembatas untuk anak atau lansia.'
      }
    ],
    related: ['turun-ke-lembah', 'akses-anak-lansia', 'perbedaan-pintu-lumajang-malang']
  },
  {
    slug: 'tiket-masuk',
    group: 'biaya',
    title: 'Tiket Masuk & Parkir Tumpak Sewu: Sumber & Konflik',
    description:
      'Catatan tarif Tumpak Sewu dari beberapa sumber berbeda: SISPARNAS, Jadesta, dan agen perjalanan. Panduan ini tidak menetapkan harga resmi.',
    h1: 'Tiket Masuk & Parkir',
    lead: 'Tarif masuk Tumpak Sewu tidak memiliki satu angka resmi yang konsisten antarsumber. Beberapa catatan merujuk angka berbeda; panduan ini hanya menyajikannya dan meminta Anda mengonfirmasi di loket.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Catatan sumber yang berbeda',
        bullets: [
          'SISPARNAS (Kemenparekraf): mencantumkan tarif masuk Rp10.000.',
          'Jadesta (Desa Wisata Sidomulyo): mencantumkan Rp100.000.',
          'Agen perjalanan: kerap menawarkan paket mulai sekitar Rp20.000 per orang, belum termasuk biaya lain.'
        ],
        callout:
          'Angka di atas adalah catatan pihak ketiga, bukan tarif terkini yang dijamin. Biaya parkir, kategori pengunjung, dan layanan pemandu belum termasuk dalam angka tersebut. Tanyakan semuanya di loket sebelum membayar.'
      },
      {
        heading: 'Yang harus ditanyakan di loket',
        bullets: [
          'Kategori pengunjung (dewasa/anak/lansia) dan area yang tercakup.',
          'Biaya parkir kendaraan dan aturannya.',
          'Apakah pemandu diwajibkan untuk rute yang dipilih, dan apa cakupannya.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Berapa harga tiket sekarang?',
        a: 'Panduan ini tidak menetapkan harga. Konfirmasikan tarif, kategori, dan cakupan area kepada petugas di lokasi sebelum membayar.'
      },
      {
        q: 'Apakah ada tiket satu pintu untuk semua area?',
        a: 'Jangan mengasumsikan. Tanyakan apakah tiket mencakup kedua sisi pintu dan area lembah.'
      }
    ],
    related: ['jam-buka', 'perbedaan-pintu-lumajang-malang', 'pemandu-lokal']
  },
  {
    slug: 'jam-buka',
    group: 'waktu',
    title: 'Jam Buka Tumpak Sewu & Penutupan Sementara',
    description:
      'Jam operasional Tumpak Sewu menurut catatan: SISPARNAS 07.30–15.30 vs catatan Maps 07.00–15.00. Konfirmasi penutupan sementara di lokasi.',
    h1: 'Jam Buka & Penutupan',
    lead: 'Catatan waktu buka Tumpak Sewu juga berbeda antarsumber. Waktu yang tercantum tidak menjamin akses semua area atau waktu masuk terakhir.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Catatan waktu yang berbeda',
        bullets: [
          'SISPARNAS: 07.30–15.30.',
          'Catatan Google Maps (diperiksa 19 Oktober 2026): 07.00–15.00 setiap hari (WIB).'
        ],
        callout:
          'Ini adalah catatan pihak ketiga bertanggal, bukan jaminan operasi hari libur, waktu masuk terakhir, atau akses semua area. Konfirmasikan ke lokasi sebelum berangkat.'
      },
      {
        heading: 'Penutupan sementara',
        paragraphs: [
          'Hujan deras, debit air tinggi, atau kebijakan pengelola dapat menutup sebagian kawasan—termasuk jalur lembah—meskipun area panorama tampak dibuka.',
          'Ikuti pengumuman dan arahan petugas; jangan memaksakan turun saat akses dibatasi.'
        ]
      }
    ],
    faqs: [
      {
        q: 'Jam berapa Tumpak Sewu buka?',
        a: 'Catatan berbeda antara 07.00–15.00 (Maps) dan 07.30–15.30 (SISPARNAS). Konfirmasikan hari kunjungan Anda langsung di lokasi.'
      },
      {
        q: 'Apakah lembah selalu ikut buka?',
        a: 'Tidak dijamin. Penutupan sebagian kawasan dapat terjadi kapan saja karena cuaca atau petugas.'
      }
    ],
    related: ['cuaca', 'keselamatan', 'tiket-masuk']
  },
  {
    slug: 'musim-terbaik',
    group: 'waktu',
    title: 'Musim & Waktu Terbaik ke Tumpak Sewu',
    description:
      'Kapan waktu terbaik ke Tumpak Sewu: perbedaan musim kemarau dan hujan di Jawa Timur, trade-off debit air dan visibilitas, serta hari kerja vs akhir pekan.',
    h1: 'Kapan Waktu Terbaik?',
    lead: 'Tidak ada satu "bulan terbaik" mutlak. Musim kemarau dan hujan masing-masing memberi pengalaman berbeda; pilih berdasarkan preferensi debit air dan kenyamanan jalur.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Musim kemarau vs hujan',
        paragraphs: [
          'Jawa Timur umumnya memasuki musim hujan sekitar November–Maret. Di luar bulan tersebut, jalur cenderung lebih kering dan risiko aliran mendadak lebih rendah.',
          'Hujan meningkatkan debit air (tirai lebih penuh) namun menurunkan visibilitas dan menambah risiko jalur licin serta aliran.'
        ]
      },
      {
        heading: 'Waktu dalam hari',
        bullets: [
          'Pagi hari memberi cahaya lebih lembut dan waktu membaca cuaca sebelum siang.',
          'Akhir pekan dan hari libur cenderung lebih ramai; konfirmasikan kapasitas dan parkir.'
        ],
        callout:
          'Panduan ini tidak meramalkan cuaca. Periksa prakiraan BMKG dan status di lokasi sebelum berangkat.'
      }
    ],
    faqs: [
      {
        q: 'Bulan apa paling bagus?',
        a: 'Tergantung preferensi Anda: kemarau lebih aman untuk jalur, hujan memberi debit lebih penuh. Tidak ada jaminan cuaca per bulan.'
      },
      {
        q: 'Apakah pagi lebih baik dari sore?',
        a: 'Pagi memberi waktu membaca cuaca dan menghindari siang yang panas; keduanya dapat dipilih sesuai rencana.'
      }
    ],
    related: ['cuaca', 'jam-buka', 'separuh-hari']
  },
  {
    slug: 'cuaca',
    group: 'waktu',
    title: 'Cuaca & Debit Air Tumpak Sewu: Cek Sebelum Berangkat',
    description:
      'Cara membaca cuaca dan debit air Tumpak Sewu sebelum berangkat: prakiraan BMKG, hubungan hujan dengan jalur licin, dan mengapa panduan tidak meramalkan debit.',
    h1: 'Cuaca & Debit Air',
    lead: 'Cuaca adalah faktor penentu keselamatan jalur Tumpak Sewu. Hujan dapat mengubah debit dan kondisi pijakan dengan cepat.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Mengapa cuaca penting',
        paragraphs: [
          'Hujan meningkatkan debit air dan membuat pijakan basah, licin, serta berisiko aliran mendadak di lembah. Jalur yang kering di pagi bisa berubah sebelum siang.',
          'Panduan ini tidak menyediakan data debit air secara langsung dan tidak meramalkan debit hari ini.'
        ]
      },
      {
        heading: 'Cara memeriksa sebelum berangkat',
        bullets: [
          'Baca prakiraan cuaca resmi BMKG untuk wilayah Pronojiwo, Lumajang.',
          'Konfirmasikan status area dan jalur lembah kepada petugas di lokasi.',
          'Jika hujan deras atau debit tinggi, tunda atau batalkan rencana turun ke lembah.'
        ],
        callout:
          'Air sungai bukan kolam berenang. Jangan menganggap aliran sebagai area bermain air; ikuti batas petugas.'
      }
    ],
    faqs: [
      {
        q: 'Apakah boleh berenang di Tumpak Sewu?',
        a: 'Panduan ini tidak mengonfirmasi izin atau keamanan berenang. Ikuti batas dan arahan petugas di lokasi.'
      },
      {
        q: 'Bagaimana jika hari hujan?',
        a: 'Hindari turun ke lembah saat hujan deras. Gunakan rencana alternatif dan konfirmasikan status buka.'
      }
    ],
    related: ['keselamatan', 'jam-buka', 'saat-hujan']
  },
  {
    slug: 'lama-kunjungan',
    group: 'waktu',
    title: 'Berapa Lama Mengunjungi Tumpak Sewu?',
    description:
      'Perkiraan durasi kunjungan Tumpak Sewu: hanya panorama, panorama + turun lembah, hingga gabungan dengan Goa Tetes. Sesuaikan dengan konfirmasi akses.',
    h1: 'Berapa Lama Waktunya?',
    lead: 'Durasi kunjungan bergantung area yang diizinkan dan kondisi jalur. Berikut perkiraan kerangka waktu, bukan jaminan.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Kerangka waktu',
        bullets: [
          'Hanya panorama atas: seporsi waktu singkat; sesuaikan dengan akses yang benar-benar diizinkan.',
          'Panorama + turun lembah: butuh waktu lebih panjang karena jalur curam dan perjalanan kembali.',
          'Gabungan dengan Goa Tetes: tambahkan waktu perjalanan antarobjek.'
        ],
        callout:
          'Semua angka di atas hanya kerangka. Konfirmasikan area yang dibuka dan waktu tutup sebelum menyusun rencana.'
      }
    ],
    faqs: [
      {
        q: 'Cukupkah separuh hari?',
        a: 'Untuk panorama atas mungkin cukup. Jika ingin turun lembah, sisakan waktu lebih panjang dan konfirmasikan status buka.'
      },
      {
        q: 'Apakah bisa Tumpak Sewu + Goa Tetes sehari?',
        a: 'Dimungkinkan dengan manajemen waktu yang baik, asalkan kedua objek sedang dibuka. Lihat panduan 1 hari lembah + Goa Tetes.'
      }
    ],
    related: ['musim-terbaik', 'sehari-lembah-goatetes', 'turun-ke-lembah']
  },
  {
    slug: 'pemandu-lokal',
    group: 'aman',
    title: 'Perlu Pemandu Lokal di Tumpak Sewu?',
    description:
      'Apakah pemandu lokal wajib di Tumpak Sewu, kisaran biaya, cara menemukan pemandu terverifikasi, dan bahwa pemandu tidak menggantikan penutupan akses.',
    h1: 'Perlu Pemandu Lokal?',
    lead: 'Pemandu dapat membantu navigasi dan memahami lanskap, tetapi kewajiban dan biayanya bervariasi per rute dan hari. Panduan ini tidak menetapkan tarif pemandu.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Kewajiban dan biaya',
        paragraphs: [
          'Kewajiban, layanan, dan biaya pemandu untuk rute tertentu belum diverifikasi panduan ini. Tanyakan kepada petugas untuk area yang benar-benar akan dikunjungi.',
          'Jika memakai jasa pemandu, sepakati cakupan, durasi, dan biaya sebelum berangkat.'
        ]
      },
      {
        heading: 'Cara menemukan pemandu',
        bullets: [
          'Tanyakan petugas atau pengelola di pintu masuk mengenai pemandu yang tersedia.',
          'Desa Wisata Sidomulyo memiliki kontak pengelola desa (085233272411) untuk informasi wisata.'
        ],
        callout:
          'Kehadiran pemandu tidak menggantikan penutupan atau batas akses petugas. Jika akses ditutup, pemandu pun tidak dapat membawa Anda masuk.'
      }
    ],
    faqs: [
      {
        q: 'Berapa biaya pemandu?',
        a: 'Belum diverifikasi. Sepakati biaya dan cakupan langsung dengan pihak yang menyediakan sebelum memulai.'
      },
      {
        q: 'Apakah tanpa pemandu tetap aman?',
        a: 'Untuk area panorama atas mungkin tanpa pemandu, tetapi turun lembah butuh kehati-hatian ekstra. Konfirmasikan status dan ikuti arahan petugas.'
      }
    ],
    related: ['turun-ke-lembah', 'tiket-masuk', 'desa-sidomulyo']
  },
  {
    slug: 'perlengkapan',
    group: 'aman',
    title: 'Alas Kaki & Perlengkapan ke Tumpak Sewu',
    description:
      'Perlengkapan Tumpak Sewu: alas kaki anti-slip, tas anti-air, baju ganti, air minum, dan tongkat. Sesuaikan dengan rencana turun lembah atau hanya panorama.',
    h1: 'Bawa Apa?',
    lead: 'Persiapan yang tepat mengurangi risiko jalur licin dan cuaca berubah. Berikut daftar dasar, bukan daftar wajib mutlak.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Perlengkapan dasar',
        bullets: [
          'Alas kaki dengan cengkeraman baik untuk permukaan basah; hindari sol licin.',
          'Pelindung perangkat (kantong anti-air) dan baju ganti jika turun lembah.',
          'Air minum cukup, makanan ringan, dan tongkat jika diperlukan.'
        ]
      },
      {
        heading: 'Sebelum masuk jalur',
        paragraphs: [
          'Siapkan kebutuhan sebelum memasuki rute pegunungan; jangan mengandalkan pembayaran nontunai di semua titik.',
          'Bawa uang tunai secukupnya dan kembalikan sampah Anda.'
        ],
        callout:
          'Sinyal seluler tidak dapat diandalkan di setiap area. Simpan informasi perjalanan dan peta secara luring.'
      }
    ],
    faqs: [
      {
        q: 'Apakah wajib bawa sepatu khusus?',
        a: 'Tidak ada aturan wajib, tetapi alas kaki dengan cengkeraman baik sangat disarankan karena jalur basah dan licin.'
      },
      {
        q: 'Bolehkah bawa tas besar?',
        a: 'Lebih baik tas yang menyisakan kedua tangan bebas, terutama jika turun lembah.'
      }
    ],
    related: ['turun-ke-lembah', 'keselamatan', 'saat-hujan']
  },
  {
    slug: 'akses-anak-lansia',
    group: 'aman',
    title: 'Tumpak Sewu untuk Anak, Lansia & Disabilitas',
    description:
      'Akses Tumpak Sewu bagi anak, lansia, dan penyandang disabilitas: apakah panorama atas ramah kereta dorong, pantangan turun lembah, dan opsi pengganti.',
    h1: 'Anak, Lansia & Akses',
    lead: 'Area panorama atas umumnya lebih ringan, tetapi tangga dan pembatas perlu dikonfirmasi. Turun ke lembah tidak disarankan bagi yang memiliki keterbatasan mobilitas.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Panorama atas',
        paragraphs: [
          'Jika hanya melihat dari area atas, sesuaikan dengan kondisi tangga, pembatas, dan jarak jalan kaki. Jangan menganggap semua titik ramah kereta dorong atau kursi roda.',
          'Konfirmasikan ketersediaan toilet dan akses kebutuhan khusus kepada petugas.'
        ]
      },
      {
        heading: 'Turun lembah',
        bullets: [
          'Jalur curam, licin, dan bersinggungan air tidak disarankan bagi anak kecil tanpa pengawasan ketat, lansia, atau penyandang disabilitas mobilitas.',
          'Pilih alternatif panorama jika kondisi tidak mendukung turun.'
        ],
        callout:
          'Fasilitas seperti toilet akses disabilitas dan ketersediaan layanan harian belum diverifikasi panduan ini. Tanyakan langsung ke petugas.'
      }
    ],
    faqs: [
      {
        q: 'Bolehkah bawa anak kecil?',
        a: 'Untuk panorama atas mungkin, dengan pengawasan. Turun lembah tidak disarankan untuk anak tanpa persiapan fisik dan pengawasan ketat.'
      },
      {
        q: 'Apakah ada akses kursi roda?',
        a: 'Belum diverifikasi. Konfirmasikan kondisi tangga, pembatas, dan akses kebutuhan khusus di lokasi.'
      }
    ],
    related: ['panorama-vs-lembah', 'perlengkapan', 'keselamatan']
  },
  {
    slug: 'keselamatan',
    group: 'aman',
    title: 'Keselamatan: Musim Hujan, Banjir & Semeru',
    description:
      'Keselamatan Tumpak Sewu: risiko hujan deras, aliran sungai, dan status Gunung Semeru yang aktif. Rujuk PVMBG/MAGMA dan BMKG, bukan tebakan.',
    h1: 'Keselamatan di Tumpak Sewu',
    lead: 'Tumpak Sewu berada di kaki Gunung Semeru, gunung berapi aktif. Keselamatan bergantung pada cuaca, debit air, dan arahan petugas—bukan asumsi.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Risiko alam',
        bullets: [
          'Hujan deras dapat meningkatkan debit dan memicu aliran mendadak di lembah.',
          'Jalur licin, curam, dan bersinggungan air meningkatkan risiko terjatuh.',
          'Pohon, tebing, dan material longsor dapat bergerak saat curah hujan tinggi.'
        ]
      },
      {
        heading: 'Rujuk sumber resmi',
        paragraphs: [
          'Untuk status gunung berapi Semeru, rujuk PVMBG dan MAGMA Indonesia (Badan Geologi). Jangan menduga status aman dari foto atau cuaca cerah saja.',
          'Untuk cuaca dan prakiraan hujan, rujuk BMKG.'
        ],
        callout:
          'Jika petugas membatasi akses, itu adalah keputusan keselamatan. Berbalik adalah pilihan wajar, bukan kegagalan rencana.'
      }
    ],
    faqs: [
      {
        q: 'Apakah Tumpak Sewu aman hari ini?',
        a: 'Panduan ini tidak menilai keamanan hari ini. Cek PVMBG/MAGMA untuk Semeru dan BMKG untuk cuaca, lalu konfirmasikan ke petugas di lokasi.'
      },
      {
        q: 'Bagaimana jika Semeru erupsi?',
        a: 'Ikuti arahan otoritas dan petugas setempat sepenuhnya. Jangan mendekati area berisiko; rencanakan evakuasi jika diinstruksikan.'
      }
    ],
    related: ['cuaca', 'saat-hujan', 'perlengkapan']
  },
  {
    slug: 'lokasi',
    group: 'akses',
    title: 'Lokasi & Alamat Tumpak Sewu (Sidomulyo, Lumajang)',
    description:
      'Alamat dan titik peta Tumpak Sewu di Desa Sidomulyo, Pronojiwo, Lumajang: koordinat, plus code, dua pintu masuk, dan cara menggunakan peta.',
    h1: 'Lokasi Tumpak Sewu',
    lead: 'Tumpak Sewu berada di Desa Sidomulyo, Kecamatan Pronojiwo, Kabupaten Lumajang, Jawa Timur. Gunakan pin yang sesuai dengan pintu masuk yang Anda tuju.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Alamat & koordinat',
        paragraphs: [
          'Alamat: Jl. Raya Dampit–Lumajang, Besukcukit, Sidomulyo, Pronojiwo, Lumajang 67374.',
          'Koordinat area: sekitar -8.2315, 112.9176. Plus code: QW99+C2 Sidomulyo.',
          'Titik masuk Lumajang dan Malang berjarak sekitar 1 km; pastikan pin menunjuk pintu yang Anda pilih.'
        ]
      },
      {
        heading: 'Menggunakan peta',
        bullets: [
          'Masukkan alamat lengkap beserta nama desa untuk menghindari pintu yang salah.',
          'Konfirmasikan titik turun, parkir, dan sambungan terakhir kepada operator.'
        ],
        callout:
          'Nama destinasi saja tidak menjelaskan seluruh pintu atau cakupan tiket. Pastikan pin sesuai tujuan Anda.'
      }
    ],
    faqs: [
      {
        q: 'Di desa mana Tumpak Sewu berada?',
        a: 'Desa Sidomulyo, Kecamatan Pronojiwo, Kabupaten Lumajang, Jawa Timur.'
      },
      {
        q: 'Berapa jarak dua pintu masuk?',
        a: 'Diperkirakan sekitar 1 km, tetapi waktu tempuh dan rute tidak identik. Pilih dan konfirmasi pintu Anda.'
      }
    ],
    related: ['perbedaan-pintu-lumajang-malang', 'dari-lumajang', 'dari-malang']
  },
  // ---------- B. Transportasi ----------
  {
    slug: 'dari-malang',
    group: 'transport',
    title: 'Dari Malang ke Tumpak Sewu: Rute & Waktu',
    description:
      'Cara ke Tumpak Sewu dari Malang: jarak sekitar 60–70 km, opsi bus/angkot/sewa, perkiraan waktu, dan risiko jadwal terakhir.',
    h1: 'Dari Malang',
    lead: 'Malang adalah titik keberangkatan umum karena koneksi transportasi kota. Jarak ke Tumpak Sewu diperkirakan 60–70 km, dengan waktu tempuh bergantung rute dan kondisi jalan.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Opsi transportasi',
        bullets: [
          'Bus/angkutan umum: tanyakan rute yang benar-benar beroperasi ke arah Pronojiwo dan sambungan terakhir ke pintu masuk.',
          'Sewa kendaraan: lebih fleksibel untuk titik turun dan perjalanan pulang.',
          'Motor: memungkinkan, tetapi konfirmasikan kondisi jalan pegunungan.'
        ]
      },
      {
        heading: 'Risiko jadwal',
        paragraphs: [
          'Jadwal angkutan umum terakhir perlu dikonfirmasi; beberapa rute diperkirakan beroperasi hingga sekitar sore hari.',
          'Sisakan jeda untuk cuaca dan pekerjaan jalan.'
        ],
        callout:
          'Tidak ada jadwal atau layanan langsung yang dijamin di sini. Konfirmasikan tanggal perjalanan Anda kepada operator.'
      }
    ],
    faqs: [
      {
        q: 'Berapa lama dari Malang?',
        a: 'Perkiraan bervariasi; jangan mengandalkan satu angka tetap karena kondisi jalan dan sambungan terakhir.'
      },
      {
        q: 'Apakah ada bus langsung?',
        a: 'Belum diverifikasi. Tanyakan operator mengenai rute menuju Pronojiwo dan sambungan ke pintu masuk.'
      }
    ],
    related: ['sewa-vs-umum', 'satu-hari-malang', 'perbedaan-pintu-lumajang-malang']
  },
  {
    slug: 'dari-lumajang',
    group: 'transport',
    title: 'Dari Lumajang ke Tumpak Sewu: Rute & Waktu',
    description:
      'Cara ke Tumpak Sewu dari Lumajang: jarak Desa Sidomulyo sekitar 61 km dari terminal Minak Koncar, opsi angkot/sewa, dan sambungan terakhir.',
    h1: 'Dari Lumajang',
    lead: 'Lumajang adalah ibu kota kabupaten terdekat. Desa Sidomulyo diperkirakan sekitar 61 km dari terminal Minak Koncar; sisa rute membutuhkan sambungan lokal.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Rute umum',
        paragraphs: [
          'Dari terminal Minak Koncar Lumajang, tanyakan angkutan yang menuju arah Pronojiwo dan titik turun terdekat ke Sidomulyo.',
          'Sewa kendaraan dapat mengurangi risiko sambungan terakhir yang tidak pasti.'
        ]
      },
      {
        heading: 'Sambungan terakhir',
        bullets: [
          'Konfirmasikan titik turun, ongkos, dan perjalanan pulang sebelum berangkat.',
          'Jangan menganggap ada layanan langsung menuju pintu masuk pada tanggal perjalanan Anda.'
        ],
        callout:
          'Tarif dan frekuensi angkutan lokal belum diverifikasi panduan ini. Tanyakan langsung kepada operator.'
      }
    ],
    faqs: [
      {
        q: 'Berapa jarak dari Lumajang kota?',
        a: 'Desa Sidomulyo diperkirakan sekitar 61 km dari terminal Minak Koncar Lumajang.'
      },
      {
        q: 'Apakah mudah naik angkot?',
        a: 'Tergantung rute harian. Konfirmasikan kepada operator mengenai jadwal dan sambungan ke pintu masuk.'
      }
    ],
    related: ['dari-malang', 'sewa-vs-umum', 'lokasi']
  },
  {
    slug: 'dari-surabaya',
    group: 'transport',
    title: 'Dari Surabaya ke Tumpak Sewu: Rute & Waktu',
    description:
      'Cara ke Tumpak Sewu dari Surabaya: kereta/bus ke Malang atau Lumajang lalu sambungan, perkiraan total, dan saran menginap.',
    h1: 'Dari Surabaya',
    lead: 'Pengunjung dari luar provinsi sering mulai dari Surabaya. Rencanakan koneksi darat ke Malang atau Lumajang, lalu sambungan lanjutan ke Pronojiwo.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Koneksi awal',
        bullets: [
          'Kereta atau bus dari Surabaya ke Malang atau Lumajang, lalu lanjut dengan angkutan atau sewa.',
          'Total waktu tempuh bervariasi; jangan mengandalkan satu angka tetap.'
        ]
      },
      {
        heading: 'Saran perjalanan',
        paragraphs: [
          'Menginap di Malang atau Lumajang dapat mengurangi risiko mengejar koneksi terakhir.',
          'Konfirmasikan jadwal kereta/bus dan sambungan lokal untuk tanggal perjalanan Anda.'
        ],
        callout:
          'Panduan ini tidak menjual tiket atau layanan. Rujuk operator resmi untuk jadwal terkini.'
      }
    ],
    faqs: [
      {
        q: 'Apakah bisa pulang hari yang sama ke Surabaya?',
        a: 'Dimungkinkan jika koneksi lancar, tetapi risiko jadwal terakhir tinggi. Pertimbangkan menginap di Malang/Lumajang.'
      },
      {
        q: 'Lewat Malang atau Lumajang?',
        a: 'Keduanya memungkinkan. Malang umum untuk koneksi; pilih berdasarkan jadwal Anda.'
      }
    ],
    related: ['dari-malang', 'dari-lumajang', 'menginap']
  },
  {
    slug: 'sewa-vs-umum',
    group: 'transport',
    title: 'Sewa Kendaraan vs Angkutan Umum ke Tumpak Sewu',
    description:
      'Perbandingan sewa mobil/motor vs angkutan umum ke Tumpak Sewu: biaya, fleksibilitas, koneksi terakhir, dan tips negosiasi tanpa komisi.',
    h1: 'Sewa atau Umum?',
    lead: 'Memilih antara sewa kendaraan dan angkutan umum bergantung fleksibilitas, anggaran, dan kenyamanan koneksi terakhir menuju pintu masuk.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Pertimbangan',
        bullets: [
          'Sewa: fleksibel untuk titik turun, parkir, dan perjalanan pulang; biaya disepakati di awal.',
          'Umum: lebih murah tetapi bergantung jadwal dan sambungan terakhir yang belum pasti.',
          'Motor: memungkinkan, tetapi konfirmasikan kondisi jalan pegunungan.'
        ]
      },
      {
        heading: 'Tips',
        paragraphs: [
          'Sepakati tujuan, tarif, titik tunggu, durasi sewa, dan biaya parkir sebelum berangkat.',
          'Situs ini tidak menunjuk operator tertentu dan tidak menerima komisi perjalanan.'
        ],
        callout:
          'Bawa uang tunai secukupnya; jangan mengandalkan pembayaran nontunai di semua titik.'
      }
    ],
    faqs: [
      {
        q: 'Lebih murah sewa atau umum?',
        a: 'Umum biasanya lebih murah per orang, tetapi sewa lebih fleksibel untuk grup dan perjalanan pulang.'
      },
      {
        q: 'Apakah aman sewa motor?',
        a: 'Memungkinkan, tetapi konfirmasikan kondisi jalan pegunungan dan pastikan kendaraan layak.'
      }
    ],
    related: ['dari-malang', 'dari-lumajang', 'dari-surabaya']
  },
  {
    slug: 'ke-bromo',
    group: 'transport',
    title: 'Tumpak Sewu ke Bromo: Apakah Masuk Akal?',
    description:
      'Menyambung Tumpak Sewu ke Bromo: jarak dan waktu tempuh diperkirakan 3–4 jam, apakah bisa sehari, titik menginap, dan kondisi jalan.',
    h1: 'Tumpak Sewu ke Bromo',
    lead: 'Tumpak Sewu dan Bromo berada dalam kawasan wisata Jawa Timur yang sama, tetapi dipisahkan jarak tempuh yang tidak sebentar. Menyambung keduanya butuh perencanaan.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Jarak & waktu',
        paragraphs: [
          'Perkiraan waktu tempuh antarkedua objek berkisar 3–4 jam lebih, bergantung rute dan kondisi jalan.',
          'Menyambung dalam satu hari sangat padat; pertimbangkan menginap di antara.'
        ]
      },
      {
        heading: 'Rencana',
        bullets: [
          'Jika ingin Bromo (melihat matahari terbit), rencanakan menginap di area sekitar Bromo.',
          'Konfirmasikan kondisi jalan dan status kawasan TNBTS.'
        ],
        callout:
          'Bromo berada dalam Taman Nasional Bromo Tengger Semeru (TNBTS) dengan aturan tiket dan akses sendiri. Ini bukan bagian dari tiket Tumpak Sewu.'
      }
    ],
    faqs: [
      {
        q: 'Bisa Tumpak Sewu lalu Bromo sehari?',
        a: 'Sangat padat dan bergantung jadwal. Lebih nyaman membagi dua hari dengan menginap di antara.'
      },
      {
        q: 'Apakah satu tiket untuk keduanya?',
        a: 'Tidak. Bromo dikelola dalam TNBTS dengan tiket dan aturan berbeda.'
      }
    ],
    related: ['multi-hari-bromo', 'menginap', 'obyek-dekat']
  },
  // ---------- C. Sekitar & Fasilitas ----------
  {
    slug: 'makan-sekitar',
    group: 'sekitar',
    title: 'Makan & Minum di Sekitar Tumpak Sewu',
    description:
      'Panduan netral makan dan minum di sekitar Tumpak Sewu: kategori warung, jam buka bervariasi, bawa air sendiri, dan tanpa rekomendasi toko tertentu.',
    h1: 'Makan di Sekitar',
    lead: 'Situs ini tidak memberi peringkat atau merekomendasikan nama usaha tertentu. Berikut panduan umum mencari makan dan minum di sekitar objek.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Apa yang tersedia',
        paragraphs: [
          'Kelengkapan desa mencantumkan kategori kuliner, tempat makan, dan kios suvenir sebagai fasilitas, tetapi tidak menyebut nama atau harga tertentu.',
          'Warung di area desa umumnya sederhana; jam buka dan ketersediaan bervariasi.'
        ]
      },
      {
        heading: 'Tips praktis',
        bullets: [
          'Siapkan kebutuhan minum pribadi sebelum masuk jalur.',
          'Konfirmasikan lokasi, jam buka, kebersihan, dan kebutuhan diet kepada penyedia sebelum mengandalkannya.',
          'Bawa uang tunai; jangan mengandalkan nontunai di semua titik.'
        ],
        callout:
          'Panduan ini independen. Tidak ada daftar sponsor atau rekomendasi berbayar.'
      }
    ],
    faqs: [
      {
        q: 'Apakah ada restoran di dalam objek?',
        a: 'Ketersediaan belum diverifikasi. Periksa kategori warung di desa dan konfirmasikan kepada penyedia di lokasi.'
      },
      {
        q: 'Boleh bawa makanan sendiri?',
        a: 'Disarankan menyiapkan air dan makanan ringan sendiri, serta mengembalikan sampah Anda.'
      }
    ],
    related: ['menginap', 'desa-sidomulyo', 'saat-hujan']
  },
  {
    slug: 'menginap',
    group: 'sekitar',
    title: 'Menginap Dekat Tumpak Sewu: Pronojiwo, Lumajang, Malang',
    description:
      'Opsi menginap dekat Tumpak Sewu: Desa Sidomulyo secara resmi belum memiliki homestay, sehingga pilih Pronojiwo, Lumajang, atau Malang.',
    h1: 'Di Mana Menginap?',
    lead: 'Penting: Desa Wisata Sidomulyo secara resmi mencatat belum memiliki homestay. Jangan mencari daftar penginapan di tingkat desa; pilih opsi di sekitarnya.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Opsi menginap',
        bullets: [
          'Kecamatan Pronojiwo: paling dekat ke objek, cocok untuk pagi hari lebih awal.',
          'Kota Lumajang: lebih banyak pilihan fasilitas kota dan koneksi transportasi.',
          'Kota Malang: hub transportasi dan pilihan terluas, cocok jika menyambung perjalanan lain.'
        ]
      },
      {
        heading: 'Cara memilih',
        paragraphs: [
          'Sesuaikan dengan rencana: dekat objek untuk subuh, kota untuk kenyamanan dan koneksi.',
          'Konfirmasikan lokasi, akses, jam masuk, pembatalan, dan ketersediaan kamar kepada penyedia sebelum memesan.'
        ],
        callout:
          'Sidomulyo secara resmi belum memiliki homestay. Panduan ini tidak mencantumkan nama atau harga penginapan tertentu; verifikasi langsung ke platform atau penyedia.'
      }
    ],
    faqs: [
      {
        q: 'Apakah ada homestay di Sidomulyo?',
        a: 'Secara resmi, Desa Wisata Sidomulyo mencatat belum memiliki homestay. Pilih Pronojiwo, Lumajang, atau Malang.'
      },
      {
        q: 'Mana paling dekat ke air terjun?',
        a: 'Kecamatan Pronojiwo paling dekat, tetapi pilihan lebih terbatas dibanding kota Lumajang atau Malang.'
      }
    ],
    related: ['desa-sidomulyo', 'dari-lumajang', 'makan-sekitar']
  },
  {
    slug: 'goa-tetes',
    group: 'sekitar',
    title: 'Goa Tetes: Tiket, Jam & Hubungan dengan Tumpak Sewu',
    description:
      'Goa Tetes (gua stalaktit) di Sidomulyo: tiket Rp5.000, jam 07.30–15.30, fasilitas, keterbatasan akses disabilitas, dan penyambungan dengan Tumpak Sewu.',
    h1: 'Goa Tetes',
    lead: 'Goa Tetes adalah gua stalaktit di Desa Sidomulyo, dikelola dalam kawasan yang sama dengan Tumpak Sewu. Cocok digabung dalam satu kunjungan.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Fakta dasar',
        bullets: [
          'Tiket masuk: Rp5.000 (catatan SISPARNAS).',
          'Jam operasional: 07.30–15.30 (SISPARNAS).',
          'Fasilitas: toilet tersedia, tetapi toilet akses disabilitas tidak tersedia; pusat informasi ada.',
          'Kontak PIC: Abdul Karim 081334061395.'
        ]
      },
      {
        heading: 'Penyambungan',
        paragraphs: [
          'Goa Tetes berjarak beberapa menit hingga belasan menit berkendara dari Tumpak Sewu; konfirmasikan rute harian.',
          'Parkir motor dan mobil tersedia dengan biaya kecil (catatan: motor Rp200, mobil Rp50).'
        ],
        callout:
          'Angka tiket/jam adalah catatan pihak ketiga; konfirmasikan hari kunjungan Anda di lokasi.'
      }
    ],
    faqs: [
      {
        q: 'Berapa tiket Goa Tetes?',
        a: 'SISPARNAS mencantumkan Rp5.000. Konfirmasikan di lokasi karena dapat berubah.'
      },
      {
        q: 'Apakah bisa Tumpak Sewu + Goa Tetes sehari?',
        a: 'Dimungkinkan dengan manajemen waktu yang baik, asalkan kedua objek sedang dibuka.'
      }
    ],
    related: ['tumpak-kapasbiru', 'sehari-lembah-goatetes', 'obyek-dekat']
  },
  {
    slug: 'kapas-biru',
    group: 'sekitar',
    title: 'Air Terjun Kapas Biru: Lokasi & Rute dari Tumpak Sewu',
    description:
      'Air Terjun Kapas Biru di Mulyoarjo, Pronojiwo: jarak sekitar 30–40 menit dari Tumpak Sewu, tiket diperkirakan Rp5.000–10.000, dan titik awal jalur dekat Warung Mbak Juara.',
    h1: 'Kapas Biru',
    lead: 'Kapas Biru adalah air terjun lain dalam kelompok "tiga air terjun" Pronojiwo, berjarak sekitar 30–40 menit berkendara dari Tumpak Sewu.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Fakta',
        bullets: [
          'Lokasi: Mulyoarjo, Pronojiwo, Lumajang.',
          'Tinggi sekitar 100 m, dua tingkat.',
          'Tiket diperkirakan Rp5.000–10.000; parkir Rp5.000–10.000 (sumber terbuka, belum ada halaman tarif resmi).',
          'Titik awal jalur berdekatan dengan Warung Mbak Juara.'
        ]
      },
      {
        heading: 'Catatan',
        paragraphs: [
          'Jam buka bervariasi menurut sumber (sekitar 05.00–16.00); konfirmasikan di lokasi.',
          'Jalur menuntut fisik; persiapkan seperti turun ke lembah.'
        ],
        callout:
          'Tidak ada halaman tarif resmi untuk Kapas Biru. Angka di atas hanya perkiraan dari sumber terbuka; verifikasi langsung di loket.'
      }
    ],
    faqs: [
      {
        q: 'Berapa jauh dari Tumpak Sewu?',
        a: 'Diperkirakan 30–40 menit berkendara, bergantung rute dan kondisi jalan.'
      },
      {
        q: 'Berapa tiket Kapas Biru?',
        a: 'Belum ada tarif resmi; sumber terbuka memperkirakan Rp5.000–10.000. Konfirmasikan di loket.'
      }
    ],
    related: ['goa-tetes', 'tumpak-kapasbiru', 'obyek-dekat']
  },
  {
    slug: 'desa-sidomulyo',
    group: 'sekitar',
    title: 'Desa Wisata Sidomulyo: Fasilitas & Pengalaman Lokal',
    description:
      'Desa Wisata Sidomulyo: profil desa, fasilitas (parkir, kuliner, tempat ibadah), jumlah kunjungan 2024, kontak desa, dan catatan belum ada homestay.',
    h1: 'Desa Sidomulyo',
    lead: 'Sidomulyo adalah desa wisata tempat Tumpak Sewu berada. Memahami fasilitas dan profil desa membantu merencanakan kunjungan yang lebih tenang.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Profil & fasilitas',
        bullets: [
          'Jarak dari terminal Minak Koncar Lumajang: sekitar 61 km.',
          'Kunjungan 2024: 1.326.984 (domestik 1.257.169, internasional 69.815).',
          'Fasilitas: parkir, kamar mandi umum, kios suvenir, kuliner, tempat ibadah, area swafoto, titik foto.',
          'Catatan resmi: desa belum memiliki homestay.'
        ]
      },
      {
        heading: 'Kontak & pengalaman',
        paragraphs: [
          'Kontak pengelola desa: 085233272411.',
          'Desa menawarkan paket open trip desa dengan harga catatan Rp450.000 (verifikasi langsung).'
        ],
        callout:
          'Angka kunjungan dan fasilitas merujuk profil resmi desa. Jangan menganggap semua fasilitas tersedia setiap hari; konfirmasikan di lokasi.'
      }
    ],
    faqs: [
      {
        q: 'Apakah Sidomulyo punya homestay?',
        a: 'Secara resmi desa mencatat belum memiliki homestay. Pilih Pronojiwo, Lumajang, atau Malang untuk menginap.'
      },
      {
        q: 'Berapa kontak pengelola desa?',
        a: '085233272411 untuk informasi wisata desa.'
      }
    ],
    related: ['menginap', 'makan-sekitar', 'goa-tetes']
  },
  {
    slug: 'obyek-dekat',
    group: 'sekitar',
    title: 'Obyek Wisata Dekat Tumpak Sewu: Ranu Klakah, B29, TNBTS',
    description:
      'Obyek wisata dekat Tumpak Sewu: Ranu Klakah, B29 Argosari, TNBTS, dan Gunung Semeru sebagai perjalanan lanjutan dengan catatan waktu.',
    h1: 'Obyek Wisata Dekat',
    lead: 'Selain Tumpak Sewu, kawasan sekitar menawarkan danau, titik matahari terbit, dan taman nasional. Anggap sebagai perjalanan lanjutan, bukan satu tiket.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Daftar ringkas',
        bullets: [
          'Ranu Klakah: danau di sekitar Lumajang/Pronojiwo (jarak dan jam dikonfirmasikan).',
          'B29 / Desa Argosari: dikenal untuk matahari terbit dan Milky Way (jarak dikonfirmasikan).',
          'TNBTS (Bromo Tengger Semeru): taman nasional dengan aturan tiket sendiri.',
          'Gunung Semeru: gunung berapi aktif; hanya sebagai latar belakang, rujuk PVMBG/MAGMA.'
        ]
      },
      {
        heading: 'Catatan',
        paragraphs: [
          'Jarak dan waktu tempuh untuk titik-titik di atas belum diverifikasi panduan ini; konfirmasikan sebelum menyusun rute.',
          'Sembunyikan perjalanan lanjutan dari rencana utama jika cuaca atau akses memburuk.'
        ],
        callout:
          'Semua titik di atas adalah perjalanan lanjutan terpisah. Tidak ada satu tiket yang mencakup semuanya.'
      }
    ],
    faqs: [
      {
        q: 'Apa saja dekat Tumpak Sewu?',
        a: 'Ranu Klakah, B29/Argosari, dan TNBTS (Bromo) dalam kawasan Jawa Timur Timur; jarak bervariasi, konfirmasikan.'
      },
      {
        q: 'Apakah aman mendekati Semeru?',
        a: 'Semeru aktif. Jangan mendekati area berisiko; rujuk PVMBG/MAGMA dan ikuti arahan otoritas.'
      }
    ],
    related: ['ke-bromo', 'multi-hari-bromo', 'desa-sidomulyo']
  },
  // ---------- D. Rencana Perjalanan ----------
  {
    slug: 'separuh-hari',
    group: 'rencana',
    title: 'Separuh Hari di Panorama Tumpak Sewu',
    description:
      'Rencana separuh hari hanya panorama atas Tumpak Sewu: garis waktu, perlengkapan minimal, dan kapan ini cukup.',
    h1: 'Separuh Hari',
    lead: 'Jika waktu terbatas, menikmati Tumpak Sewu dari area panorama atas sudah cukup. Berikut kerangka waktu, bukan jadwal kaku.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Kerangka waktu',
        paragraphs: [
          'Mulai pagi untuk cahaya lebih baik dan waktu membaca cuaca sebelum siang.',
          'Gunakan waktu untuk panorama, foto, dan membaca informasi di loket.',
          'Sisakan waktu perjalanan pulang sebelum angkutan terakhir.'
        ]
      },
      {
        heading: 'Kapan cukup',
        bullets: [
          'Jika Anda hanya ingin melihat tirai air dari ketinggian.',
          'Jika kondisi cuaca atau fisik tidak mendukung turun lembah.'
        ],
        callout:
          'Kerangka ini mengasumsikan area panorama dibuka. Konfirmasikan status di lokasi.'
      }
    ],
    faqs: [
      {
        q: 'Cukupkah 3–4 jam?',
        a: 'Untuk panorama atas mungkin cukup, asalkan akses dibuka dan perjalanan pulang dihitung.'
      },
      {
        q: 'Apakah perlu pemandu?',
        a: 'Untuk panorama atas biasanya tidak, tetapi konfirmasikan dengan petugas.'
      }
    ],
    related: ['panorama-vs-lembah', 'musim-terbaik', 'turun-ke-lembah']
  },
  {
    slug: 'sehari-lembah-goatetes',
    group: 'rencana',
    title: '1 Hari: Lembah Tumpak Sewu + Goa Tetes',
    description:
      'Rencana sehari Tumpak Sewu turun lembah lalu Goa Tetes: garis waktu, urutan, kebugaran, dan hidrasi.',
    h1: '1 Hari Lembah + Goa Tetes',
    lead: 'Menggabungkan turun ke lembah Tumpak Sewu dengan Goa Tetes dalam satu hari membutuhkan manajemen waktu dan fisik yang baik.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Urutan yang disarankan',
        bullets: [
          'Datang pagi; selesaikan area Tumpak Sewu (panorama dan/atau lembah) lebih dulu.',
          'Konfirmasikan status lembah sebelum menuruni jalur.',
          'Lanjut ke Goa Tetes yang berjarak beberapa menit–belasan menit berkendara.'
        ]
      },
      {
        heading: 'Yang perlu dijaga',
        paragraphs: [
          'Sisakan air minum dan energi untuk jalur lembah yang curam.',
          'Hitung waktu tutup Goa Tetes (07.30–15.30) dan perjalanan pulang.'
        ],
        callout:
          'Semua bergantung kedua objek sedang dibuka. Jika lembah ditutup, gunakan rencana alternatif.'
      }
    ],
    faqs: [
      {
        q: 'Masuk akal sehari?',
        a: 'Dimungkinkan dengan start pagi dan konfirmasi akses kedua objek.'
      },
      {
        q: 'Berapa lama total?',
        a: 'Tidak ada durasi tetap; sesuaikan dengan area yang diizinkan dan kondisi jalur.'
      }
    ],
    related: ['goa-tetes', 'turun-ke-lembah', 'sehari-kapasbiru']
  },
  {
    slug: 'tumpak-kapasbiru',
    group: 'rencana',
    title: '1 Hari Tumpak Sewu + Kapas Biru',
    description:
      'Rencana sehari Tumpak Sewu dan Kapas Biru: urutan dua air terjun, jarak 30–40 menit, kesulitan, dan perlindungan perangkat.',
    h1: 'Tumpak Sewu + Kapas Biru',
    lead: 'Menggabungkan dua air terjun Pronojiwo dalam satu hari: Tumpak Sewu dan Kapas Biru yang berjarak sekitar 30–40 menit berkendara.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Urutan',
        bullets: [
          'Selesaikan Tumpak Sewu lebih dulu (area yang lebih utama), lalu lanjut ke Kapas Biru.',
          'Konfirmasikan jam buka Kapas Biru yang bervariasi di lokasi.'
        ]
      },
      {
        heading: 'Persiapan',
        paragraphs: [
          'Kapas Biru menuntut fisik serupa turun lembah; siapkan alas kaki dan pelindung perangkat.',
          'Bawa air dan makanan ringan; warung di rute terbatas.'
        ],
        callout:
          'Tiket Kapas Biru belum ada tarif resmi; sumber terbuka memperkirakan Rp5.000–10.000. Verifikasi di loket.'
      }
    ],
    faqs: [
      {
        q: 'Berapa lama antardua air terjun?',
        a: 'Diperkirakan 30–40 menit berkendara, bergantung rute dan kondisi jalan.'
      },
      {
        q: 'Lelahkah sehari dua air terjun?',
        a: 'Cukup menuntut secara fisik, terutama jika turun lembah Tumpak Sewu. Sesuaikan dengan kebugaran.'
      }
    ],
    related: ['kapas-biru', 'goa-tetes', 'fotografi']
  },
  {
    slug: 'satu-hari-malang',
    group: 'rencana',
    title: '1 Hari dari Malang ke Tumpak Sewu',
    description:
      'Rencana sehari dari Malang ke Tumpak Sewu: waktu berangkat, risiko jadwal terakhir, dan apakah perlu pemandu.',
    h1: '1 Hari dari Malang',
    lead: 'Berkunjung Tumpak Sewu pulang hari dari Malang memungkinkan, tetapi padat. Manajemen waktu dan koneksi terakhir sangat penting.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Garis besar',
        bullets: [
          'Berangkat pagi dari Malang untuk memberi ruang cuaca dan koneksi.',
          'Konfirmasikan jadwal angkutan umum terakhir atau sewa untuk perjalanan pulang.',
          'Jika turun lembah, hitung waktu kembali sebelum area tutup.'
        ]
      },
      {
        heading: 'Risiko',
        paragraphs: [
          'Jadwal angkutan terakhir perlu dikonfirmasikan; jangan menyusun koneksi terlalu ketat.',
          'Cuaca pegunungan dan pekerjaan jalan dapat mengubah waktu tempuh.'
        ],
        callout:
          'Jika ragu mengejar koneksi pulang, pertimbangkan menginap di Malang atau Lumajang.'
      }
    ],
    faqs: [
      {
        q: 'Boleh pulang hari dari Malang?',
        a: 'Boleh, asalkan waktu berangkat dan koneksi pulang dihitung dengan jeda cadangan.'
      },
      {
        q: 'Perlu sewa atau cukup umum?',
        a: 'Sewa lebih aman untuk perjalanan pulang; umum lebih murah namun bergantung jadwal.'
      }
    ],
    related: ['dari-malang', 'menginap', 'separuh-hari']
  },
  {
    slug: 'multi-hari-bromo',
    group: 'rencana',
    title: 'Multi-Hari: Tumpak Sewu + Bromo',
    description:
      'Rencana 2–3 hari Tumpak Sewu + Bromo: titik menginap, melihat matahari terbit Bromo, dan kondisi jalan.',
    h1: 'Tumpak Sewu + Bromo',
    lead: 'Menyambung Tumpak Sewu dengan Bromo lebih nyaman dalam 2–3 hari, dengan menginap di antara kedua objek.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Kerangka rute',
        bullets: [
          'Hari 1: Tumpak Sewu (dan Goa Tetes/Kapas Biru jika waktu).',
          'Menginap di area Lumajang/Pronojiwo atau Malang.',
          'Hari 2–3: lanjut ke Bromo untuk matahari terbit; Bromo dikelola TNBTS dengan tiket sendiri.'
        ]
      },
      {
        heading: 'Catatan',
        paragraphs: [
          'Waktu tempuh antarobjek 3–4 jam lebih; jangan memaksakan satu hari.',
          'Konfirmasikan status TNBTS dan kondisi jalan.'
        ],
        callout:
          'Bromo tidak termasuk tiket Tumpak Sewu. Aturan dan tiket TNBTS berlaku sendiri.'
      }
    ],
    faqs: [
      {
        q: 'Berapa hari ideal?',
        a: '2–3 hari lebih nyaman untuk menyambung keduanya tanpa terburu-buru.'
      },
      {
        q: 'Di mana menginap di antara?',
        a: 'Pilih Pronojiwo, Lumajang, atau area sekitar Bromo sesuai rute Anda.'
      }
    ],
    related: ['ke-bromo', 'menginap', 'obyek-dekat']
  },
  {
    slug: 'saat-hujan',
    group: 'rencana',
    title: 'Saat Hujan atau Lembah Tutup: Alternatif',
    description:
      'Rencana alternatif Tumpak Sewu saat hujan deras atau lembah ditutup: apa yang bisa dilakukan, objek pengganti, dan batas keselamatan.',
    h1: 'Saat Hujan',
    lead: 'Jika hujan deras atau lembah ditutup, jangan memaksakan turun. Berikut opsi alternatif yang lebih aman.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Yang tetap bisa dilakukan',
        bullets: [
          'Nikmati area panorama atas jika dibuka dan aman.',
          'Kunjungi Goa Tetes (gua) yang kurang terpengaruh hujan dibanding lembah terbuka.',
          'Eksplorasi Desa Sidomulyo: kuliner, kios suvenir, tempat ibadah.'
        ]
      },
      {
        heading: 'Batas keselamatan',
        paragraphs: [
          'Jika petugas membatasi akses, itu keputusan keselamatan—patuhi.',
          'Jangan mendekati aliran sungai saat debit tinggi.'
        ],
        callout:
          'Kapas Biru juga tergantung kondisi; konfirmasikan sebelum pergi.'
      }
    ],
    faqs: [
      {
        q: 'Boleh turun lembah saat gerimis?',
        a: 'Lebih baik hindari. Pijakan licin dan debit dapat berubah cepat; konfirmasikan ke petugas.'
      },
      {
        q: 'Ke mana jika Tumpak Sewu tutup total?',
        a: 'Gunakan Desa Sidomulyo atau objek lain yang sedang dibuka; jangan memaksakan akses tertutup.'
      }
    ],
    related: ['keselamatan', 'goa-tetes', 'desa-sidomulyo']
  },
  {
    slug: 'mandiri-vs-agen',
    group: 'rencana',
    title: 'Tur Mandiri vs Agen Lokal ke Tumpak Sewu',
    description:
      'Perbandingan wisata mandiri dan agen lokal (open trip) ke Tumpak Sewu: biaya, fleksibilitas, dan perlindungan asuransi.',
    h1: 'Mandiri atau Agen?',
    lead: 'Anda dapat mengunjungi Tumpak Sewu secara mandiri atau melalui agen/ open trip. Pilih berdasarkan kenyamanan dan anggaran.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Perbandingan',
        bullets: [
          'Mandiri: lebih fleksibel dan lebih murah per orang, tetapi Anda mengurus koneksi dan akses.',
          'Agen/open trip: termasuk transportasi dan terkadang pemandu; desa mencatat paket sekitar Rp450.000 (verifikasi).',
          'Konfirmasikan apakah paket mencakup asuransi dan area yang diizinkan.'
        ]
      },
      {
        heading: 'Tips',
        paragraphs: [
          'Jika memakai agen, pastikan cakupan, pembatalan, dan kejelasan area yang dikunjungi.',
          'Situs ini tidak menunjuk agen tertentu dan tidak menerima komisi.'
        ],
        callout:
          'Kehadiran agen/pemandu tidak menggantikan penutupan akses petugas.'
      }
    ],
    faqs: [
      {
        q: 'Berapa paket open trip?',
        a: 'Desa mencatat paket sekitar Rp450.000; verifikasi langsung karena dapat berubah.'
      },
      {
        q: 'Lebih aman mandiri atau agen?',
        a: 'Keduanya aman bila dikelola benar. Agen membantu logistik; mandiri memberi kendali penuh.'
      }
    ],
    related: ['pemandu-lokal', 'sewa-vs-umum', 'desa-sidomulyo']
  },
  {
    slug: 'fotografi',
    group: 'rencana',
    title: 'Fotografi Tumpak Sewu: Waktu, Spot & Anti-Air',
    description:
      'Tips fotografi Tumpak Sewu: cahaya pagi terbaik, spot panorama dan lembah, perlindungan perangkat dari air, dan keamanan.',
    h1: 'Fotografi',
    lead: 'Tumpak Sewu menawarkan komposisi tirai air lebar dan lembah hijau. Waktu dan perlindungan perangkat sangat menentu.',
    updated: '28 Oktober 2026',
    sections: [
      {
        heading: 'Waktu & spot',
        bullets: [
          'Pagi memberi cahaya lebih lembut dan kabut lembah yang khas.',
          'Area panorama atas untuk gambaran keseluruhan; lembah untuk sudut dekat (jika dibuka).',
          'Hindari siang terik yang membuat kontras terlalu tinggi.'
        ]
      },
      {
        heading: 'Perlindungan & keamanan',
        paragraphs: [
          'Gunakan pelindung lensa/kantong anti-air; kabut dan percikan dekat air terbuka.',
          'Jangan mengorbankan keselamatan demi foto; ikuti batas petugas.'
        ],
        callout:
          'Foto tidak menunjukkan bahwa jalur tertentu sedang terbuka. Konfirmasikan akses sebelum memotret di area bawah.'
      }
    ],
    faqs: [
      {
        q: 'Kapan waktu terbaik memotret?',
        a: 'Pagi hari umumnya paling baik untuk cahaya dan kabut lembah.'
      },
      {
        q: 'Apakah perlu kamera tahan air?',
        a: 'Tidak wajib, tetapi pelindung perangkat sangat disarankan dekat percikan air.'
      }
    ],
    related: ['musim-terbaik', 'turun-ke-lembah', 'cuaca']
  }
];

export const topicSlugs: string[] = TOPICS.map((t) => t.slug);

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

export function getTopicsByGroup(): Record<TopicGroup, Topic[]> {
  const groups: Record<TopicGroup, Topic[]> = {
    akses: [],
    waktu: [],
    biaya: [],
    aman: [],
    transport: [],
    sekitar: [],
    rencana: []
  };
  for (const topic of TOPICS) groups[topic.group].push(topic);
  return groups;
}

export const TOPIC_GROUP_ORDER: TopicGroup[] = [
  'akses',
  'waktu',
  'biaya',
  'aman',
  'transport',
  'sekitar',
  'rencana'
];

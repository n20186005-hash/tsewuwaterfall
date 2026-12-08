import { regionalAttractions, regionalAttractionTopics } from './lumajang-region';
import { moreAttractions, moreAttractionTopics } from './east-lumajang';
import type { Topic } from './topics';

const brochure = 'https://lumajangkab.go.id/uploads/layanan/disparbud/brosur_pesona_wisata_lumajang-compress0.pdf#page=2';
const districtPlan = 'https://ppid.lumajangkab.go.id/file/Dokumen-RPD-2024-2026-Kabupaten-Lumajang-fixpdf1709802906.pdf#page=81';
const park = 'Balai Besar Taman Nasional Bromo Tengger Semeru';

interface Attraction {
  name: string;
  address: string;
  kind: string;
  source: string;
  access: string;
  operator?: string;
  contact?: string;
  hours?: string;
  price?: string;
  officialPhoto?: boolean;
  visitorSource?: string;
  photoCredit?: string;
  map?: string;
  photo?: [file: string, author: string, license: string];
}

export const attractions: Record<string, Attraction> = {
  ...moreAttractions,
  ...regionalAttractions,
  'goa-tetes': {
    name: 'Goa Tetes', address: 'Sidomulyo, Pronojiwo, Lumajang', kind: 'Gua dan aliran air',
    source: 'https://sisparnas.kemenpar.go.id/p/59220',
    access: 'Arahkan kendaraan ke Sidomulyo. Tanyakan akses Goa Tetes sebelum memilih jalur turun dari kawasan Tumpak Sewu. Siapkan uang tunai untuk loket.',
    contact: 'Abdul Karim, narahubung yang tercantum di SISParnas',
    hours: 'Setiap hari, 07.30–15.30', price: 'Rp5.000',
    photo: ['Goa_Tetes_cascades,_September_2026.jpg', 'Mcbobgorge', 'https://creativecommons.org/publicdomain/zero/1.0/']
  },
  'kapas-biru': {
    name: 'Air Terjun Kapas Biru', address: 'Desa Pronojiwo, Kecamatan Pronojiwo, Lumajang', kind: 'Air terjun',
    source: districtPlan,
    access: 'Cari pintu Kapas Biru di Pronojiwo sebelum turun ke lembah. Pastikan titik di peta adalah pintu masuk pejalan kaki dan bukan titik pengambilan foto di sisi lain tebing.',
    photo: ['Panorama_Kapas_Biru_(54026109193).jpg', 'Thank You (25 Millions) views', 'https://creativecommons.org/licenses/by/2.0/']
  },
  'kabut-pelangi': {
    name: 'Air Terjun Kabut Pelangi', address: 'Desa Pronojiwo, Kecamatan Pronojiwo, Lumajang', kind: 'Air terjun',
    source: 'https://sisparnas.kemenpar.go.id/p/59265',
    access: 'Dari Sidomulyo, lanjutkan menuju Desa Pronojiwo dan cari akses Kabut Pelangi. Tanyakan kondisi jalur di pintu masuk sebelum turun.',
    contact: 'Dedi, narahubung yang tercantum di SISParnas',
    hours: 'Setiap hari, 07.30–15.30', price: 'Rp5.000',
    officialPhoto: true
  },
  'ranu-regulo': {
    name: 'Ranu Regulo', address: 'Ranu Pane, Senduro, Lumajang', kind: 'Danau pegunungan',
    source: 'https://portalberita.lumajangkab.go.id/main/baca/aXGOephs',
    access: 'Mulai dari kawasan Ranu Pani. Brosur pariwisata Lumajang mencatat sambungan jalan kaki sekitar 200 meter dari Ranu Pani ke Ranu Regulo.',
    operator: park,
    photo: ['Ranu_Regulo_Lumajang.jpg', 'Davibromo', 'https://creativecommons.org/licenses/by-sa/4.0/']
  },
  'ranu-kumbolo': {
    name: 'Ranu Kumbolo', address: 'Ranu Pane, Senduro, Lumajang', kind: 'Danau di jalur pendakian Semeru',
    source: brochure,
    access: 'Rencanakan perjalanan ke pos Ranupani terlebih dahulu. Lanjutkan dengan berjalan kaki melalui jalur pendakian yang ditetapkan pengelola sesuai izin dan status akses.',
    operator: park,
    photo: ['Ranu_kumbolo.jpg', 'Or4ngbi4sa', 'https://creativecommons.org/licenses/by/3.0/']
  }
};

export function attractionMap(attraction: Attraction) {
  return attraction.map ?? 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(`${attraction.name}, ${attraction.address}, Jawa Timur`);
}

export const newAttractionTopics: Topic[] = [
  ...moreAttractionTopics,
  ...regionalAttractionTopics,
  {
    slug: 'kabut-pelangi', group: 'sekitar',
    title: 'Air Terjun Kabut Pelangi: Akses, Jam Buka dan Tiket',
    description: 'Panduan Air Terjun Kabut Pelangi di Desa Pronojiwo, Lumajang, dengan lokasi, jam buka, tiket, dan persiapan menuju lembah.',
    h1: 'Air Terjun Kabut Pelangi',
    lead: 'Kabut Pelangi jatuh di balik tebing dan pepohonan Pronojiwo. Siapkan waktu untuk berjalan kaki menuju lembah dan menikmati air terjun dari tempat yang stabil.',
    updated: '8 Desember 2026',
    sections: [
      { heading: 'Rencanakan kunjungan', paragraphs: ['Kunjungi Kabut Pelangi sebagai tujuan tersendiri setelah Tumpak Sewu. SISParnas mencatat pembelian tiket langsung di lokasi dengan pembayaran tunai. Tanyakan batas waktu turun sebelum membeli tiket.'] },
      { heading: 'Rute singkat', bullets: ['Cari pintu Kabut Pelangi di Desa Pronojiwo.', 'Tanyakan arah dan kondisi jalur kepada petugas, terutama setelah hujan.', 'Dari titik pandang yang dibuka, nikmati tebing dan air terjun, lalu kembali melalui jalur resmi.'] },
      { heading: 'Foto dan bekal', paragraphs: ['Bingkai jatuhan air dengan dedaunan dari tepian yang stabil. Gunakan alas kaki berdaya cengkeram dan simpan ponsel dalam pelindung percikan. SISParnas mencantumkan toilet umum dan layanan makanan atau minuman.'] }
    ],
    faqs: [
      { q: 'Di mana letak Kabut Pelangi?', a: 'Di Desa Pronojiwo, Kecamatan Pronojiwo, Kabupaten Lumajang.' },
      { q: 'Berapa tiket masuk Kabut Pelangi?', a: 'SISParnas mencatat Rp5.000, dibayar tunai di lokasi. Ikuti tarif yang ditampilkan di loket.' },
      { q: 'Jam berapa Kabut Pelangi buka?', a: 'Jadwal yang tercantum di SISParnas adalah 07.30–15.30 setiap hari. Tanyakan batas waktu turun saat tiba.' },
      { q: 'Apakah Kabut Pelangi sama dengan Kapas Biru?', a: 'Kabut Pelangi dan Kapas Biru adalah dua air terjun berbeda di Pronojiwo. Gunakan peta tujuan masing-masing.' },
      { q: 'Apa yang harus dicek setelah hujan?', a: 'Tanyakan kondisi jalur dan arahan petugas sebelum masuk. Tunda turun jika jalur ditutup.' }
    ],
    related: ['kapas-biru', 'goa-tetes', 'obyek-dekat']
  },
  {
    slug: 'ranu-regulo', group: 'sekitar',
    title: 'Ranu Regulo dari Ranu Pani: Jalur Masuk dan Rencana Kunjungan',
    description: 'Cara menuju Ranu Regulo dari Ranu Pani, informasi pengelola, persiapan jalan kaki, dan titik foto tepi danau.',
    h1: 'Ranu Regulo',
    lead: 'Danau pegunungan dekat Ranu Pani ini cocok untuk menikmati tepian air dan hutan Senduro dalam satu kunjungan singkat.',
    updated: '8 Desember 2026',
    sections: [
      { heading: 'Mulai di Ranu Pani', paragraphs: ['Jadikan Ranu Pani titik orientasi sebelum mencari jalur pejalan kaki ke Regulo. Saat menyusun perjalanan dari Tumpak Sewu, sisihkan waktu untuk berpindah dari Pronojiwo ke kawasan Senduro.'] },
      { heading: 'Rute tepi danau', bullets: ['Temui petugas di pintu kawasan dan tanyakan area tepi danau yang dibuka.', 'Ikuti jalur pejalan kaki menuju Ranu Regulo.', 'Berhenti di bidang yang kering untuk melihat tepian berhutan, lalu kembali melalui jalur masuk.'] },
      { heading: 'Foto dan persiapan', paragraphs: ['Ambil gambar dari jalur dengan pepohonan sebagai bingkai. Pagi yang mendung cocok untuk komposisi danau dan hutan. Bawa jaket dan alas kaki yang mencengkeram tanah lembap.'] },
      { heading: 'Jam kunjung dan tiket', paragraphs: ['Lihat pengumuman Balai Besar TNBTS untuk jadwal dan tarif tanggal kunjungan. Jika ingin bermalam, tanyakan aturan perkemahan dan pendaftaran sebelum berangkat.'] }
    ],
    faqs: [
      { q: 'Di desa mana Ranu Regulo berada?', a: 'Di kawasan Desa Ranu Pane, Kecamatan Senduro, Kabupaten Lumajang.' },
      { q: 'Bagaimana cara menuju danau dari Ranu Pani?', a: 'Gunakan jalur pejalan kaki yang ditunjukkan petugas. Brosur Lumajang mencatat jaraknya sekitar 200 meter dari Ranu Pani.' },
      { q: 'Apakah Ranu Regulo dan Ranu Kumbolo satu danau?', a: 'Keduanya danau berbeda. Ranu Kumbolo berada di jalur pendakian Semeru.' },
      { q: 'Bisakah berkemah?', a: 'Cek ketentuan dan ketersediaan perkemahan kepada pengelola untuk tanggal yang Anda pilih.' },
      { q: 'Apa yang sebaiknya dibawa?', a: 'Bawa jaket, air minum, alas kaki yang sesuai, dan kantong sampah pribadi.' }
    ],
    related: ['ranu-kumbolo', 'obyek-dekat']
  },
  {
    slug: 'ranu-kumbolo', group: 'sekitar',
    title: 'Ranu Kumbolo: Akses Ranupani dan Persiapan Pendakian',
    description: 'Panduan Ranu Kumbolo melalui pos Ranupani, cara memeriksa izin pendakian, serta persiapan untuk perjalanan ke danau.',
    h1: 'Ranu Kumbolo',
    lead: 'Ranu Kumbolo adalah danau di jalur pendakian Semeru. Rencanakan kunjungan dari pos Ranupani dengan mengikuti izin dan batas jalur taman nasional.',
    updated: '8 Desember 2026',
    sections: [
      { heading: 'Sebelum berangkat', paragraphs: ['Periksa pengumuman pengelola untuk status pendakian, batas jalur, kuota, dan syarat masuk pada tanggal perjalanan. Siapkan jadwal yang terpisah dari agenda lembah Tumpak Sewu.'] },
      { heading: 'Rute dari Ranupani', bullets: ['Datang ke pos Ranupani untuk memenuhi prosedur masuk.', 'Ikuti jalur resmi dan batas yang ditetapkan petugas.', 'Untuk beristirahat atau bermalam, gunakan area yang ditentukan pengelola.'] },
      { heading: 'Melihat danau dan mengambil foto', paragraphs: ['Ambil foto panorama dari jalur atau area istirahat yang diizinkan. Sertakan lereng yang mengapit danau untuk menunjukkan bentuk lembah. Siapkan lap pelindung kamera dan jaket untuk udara dingin.'] },
      { heading: 'Jam, izin, dan biaya', paragraphs: ['Ikuti jadwal keberangkatan, ketentuan pemesanan dan tarif yang ditampilkan pengelola saat pendaftaran. Hitung biaya perjalanan pendakian terpisah dari tiket wisata air terjun.'] }
    ],
    faqs: [
      { q: 'Dari mana jalur ke Ranu Kumbolo dimulai?', a: 'Persiapan masuk dan pemeriksaan izin dilakukan melalui pos Ranupani.' },
      { q: 'Apakah mobil bisa sampai ke danau?', a: 'Gunakan kendaraan untuk mencapai pos Ranupani. Perjalanan menuju danaunya dilanjutkan dengan berjalan kaki di jalur pendakian.' },
      { q: 'Siapa yang mengatur akses pendakian?', a: park + ' mengatur akses kawasan.' },
      { q: 'Bolehkah meneruskan perjalanan ke puncak?', a: 'Ikuti batas jalur yang ditetapkan pengelola untuk tanggal kunjungan. Izin menuju danau tidak otomatis berlaku untuk puncak.' },
      { q: 'Apa pilihan dengan jalan kaki lebih singkat?', a: 'Pertimbangkan Ranu Regulo yang dekat dengan Ranu Pani, setelah memeriksa jadwal dan aturan masuknya.' }
    ],
    related: ['ranu-regulo', 'obyek-dekat']
  }
];

import type { Topic } from './topics';

export const moreAttractions = {
  'coban-sriti': {
    name: 'Coban Sriti', kind: 'Air terjun',
    address: 'Dusun Jogokereng, Tamanayu, Pronojiwo, Lumajang',
    source: 'https://visitlumajang.com/pesona-air-terjun-coban-sriti-yang-memukau-di-lumajang/5276',
    map: 'https://maps.app.goo.gl/VzTPuuUoH3tPETaV7',
    photoCredit: 'Istimewa / Visit Lumajang',
    access: 'Dari arah Malang, belok kanan selepas Jembatan Pronojiwo dan ikuti papan Coban Sriti menuju Jogokereng. Dari parkir, tanyakan jalur pejalan kaki yang dibuka.',
    hours: '05.30–15.00 WIB menurut Visit Lumajang. Tanyakan jam masuk terakhir di loket.',
    price: 'Sekitar Rp10.000 per orang menurut Visit Lumajang. Ikuti tarif di loket.'
  },
  'sumber-telu': {
    name: 'Air Terjun Sumber Telu', kind: 'Air terjun mata air',
    address: 'Dusun Mulyoarjo, Pronojiwo, Lumajang',
    source: 'https://visitlumajang.com/air-terjun-sumber-telu-surga-tersembunyi-tiga-mata-air-alami-di-pronojiwo-lumajang/5666',
    map: 'https://maps.app.goo.gl/hDQXfaeNXMF8F3hJ9',
    photoCredit: 'Visit Lumajang',
    access: 'Dari sekitar Lapangan Pronojiwo, masuk ke Mulyoarjo. Tinggalkan kendaraan di titik parkir dan teruskan berjalan kaki melalui kebun salak.'
  },
  'tirtosari-view': {
    name: 'Tirtosari View', kind: 'Pemandian mata air',
    address: 'Dusun Sumbersari, Penanggal, Candipuro, Lumajang',
    source: 'https://visitlumajang.com/makin-keren-wisata-tirtosari-view-penanggal-diperbaharui/3973',
    map: 'https://maps.app.goo.gl/416jdMdj22woUboX6',
    photoCredit: 'Istimewa / Visit Lumajang',
    operator: 'BUMDes Tirtosari Makmur',
    access: 'Masuk ke Dusun Sumbersari melalui Desa Penanggal. Ikuti penunjuk Pemandian Tirtosari View menuju loket. Rute desa dapat dilalui kendaraan roda dua dan roda empat.'
  },
  tirtowono: {
    name: 'Pemandian Tirtowono', kind: 'Pemandian dan kolam renang',
    address: 'Kebonsari, Jarit, Candipuro, Lumajang',
    source: 'https://www.visitlumajang.com/refreshing-ramah-kantong-dengan-berenang-di-pemandian-tirtowono-kabupaten-lumajang/3235',
    map: 'https://maps.app.goo.gl/UWqzRebTQPm3TuLc6',
    photoCredit: 'Visit Lumajang',
    access: 'Cari pintu pemandian di tepi jalan raya di Kebonsari, Desa Jarit. Gunakan halaman parkir dan lanjutkan berjalan kaki menuju kawasan kolam.'
  },
  'air-terjun-manggisan': {
    name: 'Air Terjun Manggisan', kind: 'Air terjun dan jalur hutan',
    address: 'Desa Kandangan, Senduro, Lumajang',
    source: 'https://visitlumajang.com/menjelajahi-air-terjun-manggisan-wisata-alam-senduro-yang-penuh-kenangan/5490/2',
    photoCredit: 'Visit Lumajang',
    operator: 'Masyarakat setempat',
    access: 'Dari pusat Lumajang, ambil arah Senduro menuju Desa Kandangan. Tanyakan titik parkir warga dan awal jalur yang dapat dilalui, lalu lanjutkan berjalan kaki.'
  }
};

const details = {
  'coban-sriti': {
    lead: 'Coban Sriti dikenal juga sebagai Coban Wolu. Dari jalur di Jogokereng, lihat dua aliran air yang jatuh di dinding tebing berhutan.',
    visit: 'Mulai di akses Tamanayu. Peta wisata Lumajang juga mencantumkan Panorama Coban Sriti di Kalibening. Jika tujuan Anda jalur Coban Sriti di Jogokereng, pilih pin Tamanayu.',
    route: 'Ikuti papan dari jalan utama, parkir, lalu berjalan menuju titik pandang melalui jalur yang diarahkan petugas.',
    photo: 'Ambil foto kedua aliran sekaligus dari titik pandang yang stabil. Gunakan pepohonan sebagai bingkai dan jaga jarak dari tepi jurang.',
    question: 'Apa arti nama Coban Wolu?',
    answer: 'Wolu berarti delapan. Nama itu merujuk pada kisah jalur lama yang menyeberangi Sungai Glidik delapan kali.',
    related: ['sumber-telu', 'kabut-pelangi', 'obyek-dekat']
  },
  'sumber-telu': {
    lead: 'Tiga pancuran mata air mengalir di tebing rendah di Dusun Mulyoarjo. Jalan setapak melalui kebun salak menjadi bagian dari kunjungan.',
    visit: 'Dari sekitar lapangan desa, arahkan kendaraan ke Mulyoarjo. Jalurnya menyempit mendekati tujuan. Siapkan sekitar 10–15 menit untuk jalan kaki dari parkir.',
    route: 'Parkir di tempat yang diarahkan warga, ikuti jalan setapak di antara kebun salak, lalu kembali lewat jalur masuk.',
    photo: 'Gunakan sudut yang memasukkan ketiga pancuran, batu bertingkat, dan lumut di tebing. Berdirilah di bagian jalur yang kering.',
    question: 'Bagaimana hubungannya dengan Kapas Biru?',
    answer: 'Sumber Telu berada di atas Kapas Biru dan memasok sebagian alirannya. Gunakan panduan akses tersendiri untuk turun ke Kapas Biru.',
    related: ['coban-sriti', 'kapas-biru', 'obyek-dekat']
  },
  'tirtosari-view': {
    lead: 'Pemandian mata air di Penanggal memiliki kolam, area bambu, dan wahana foto bawah air di kaki Semeru.',
    visit: 'Setelah tiba di pintu Sumbersari, tanyakan tiket kolam dan ketentuan foto bawah air di loket. Bawa pakaian ganti bila ingin berenang.',
    route: 'Masuk dari loket, lihat area bambu, lalu pilih kolam atau tanyakan jadwal layanan foto bawah air kepada pengelola.',
    photo: 'Ambil gambar dari area bambu atau pilih layanan foto bawah air di kolam yang ditentukan pengelola.',
    question: 'Siapa pengelola Tirtosari View?',
    answer: 'BUMDes Tirtosari Makmur mengelola pemandian di Desa Penanggal.',
    related: ['tirtowono', 'obyek-dekat']
  },
  tirtowono: {
    lead: 'Tirtowono, yang juga dikenal sebagai Pemandian Jarit, memiliki beberapa kolam dan gazebo di Desa Jarit.',
    visit: 'Pilih kolam sesuai kedalaman dan kemampuan berenang. Dari pintu di tepi jalan, periksa tarif dan jam layanan di loket sebelum menuju area kolam.',
    route: 'Masuk dari sisi jalan raya, parkir di halaman, dan kenali letak gazebo sebelum memilih kolam.',
    photo: 'Dari area duduk, padukan warna perosotan dengan deretan pepohonan. Hindari memotret pengunjung lain dari dekat.',
    question: 'Apakah Tirtowono sama dengan Tirtosari View?',
    answer: 'Keduanya pemandian berbeda di Candipuro. Tirtowono berada di Jarit, sedangkan Tirtosari View berada di Penanggal.',
    related: ['tirtosari-view', 'obyek-dekat']
  },
  'air-terjun-manggisan': {
    lead: 'Air Terjun Manggisan berada di Kandangan, Senduro. Perjalanan menuju tebing air terjun mengikuti jalur hutan dengan medan berbatu dan aliran kecil.',
    visit: 'Bawa air minum dan bekal dari desa. Warga sekitar membantu mengarahkan parkir. Tanyakan kondisi penyeberangan dan ketersediaan tempat parkir sebelum masuk.',
    route: 'Mulai di Kandangan, lanjutkan dari batas jalan kendaraan melalui jalur hutan, dan kembali bila arus sungai menguat.',
    photo: 'Ambil foto seluruh jatuhan air dengan tebing sebagai bingkai dari tepian yang stabil. Jauhi batu licin di dekat kolam.',
    question: 'Apakah ada tiket masuk?',
    answer: 'Visit Lumajang menyebut pengunjung biasanya hanya membayar parkir kendaraan. Konfirmasikan biaya kepada warga yang berjaga.',
    related: ['ranu-regulo', 'obyek-dekat']
  }
};

export const moreAttractionTopics: Topic[] = Object.entries(moreAttractions).map(([slug, destination]) => {
  const detail = details[slug as keyof typeof details];
  return {
    slug, group: 'sekitar', title: `${destination.name}: Lokasi, Akses dan Panduan Kunjungan`,
    description: `Panduan ${destination.name} di ${destination.address}, dengan titik masuk, rute kunjungan, dan saran foto.`,
    h1: destination.name, lead: detail.lead, updated: '8 Desember 2026',
    sections: [
      { heading: 'Sebelum berkunjung', paragraphs: [detail.visit] },
      { heading: 'Rute kunjungan', paragraphs: [detail.route] },
      { heading: 'Tempat mengambil foto', paragraphs: [detail.photo] }
    ],
    faqs: [
      { q: `Di mana lokasi ${destination.name}?`, a: destination.address + '.' },
      { q: 'Dari mana mulai perjalanan?', a: destination.access },
      { q: detail.question, a: detail.answer },
      { q: 'Dari mana mengambil foto?', a: detail.photo },
      { q: 'Apa yang perlu disiapkan?', a: detail.visit }
    ],
    related: detail.related
  };
});

import type { Topic } from './topics';

export const moreAttractions = {
  'ranu-darungan': {
    name: 'Ranu Darungan', kind: 'Danau hutan dan kawasan konservasi',
    address: 'Dusun Darungan, Pronojiwo, Lumajang',
    source: 'https://visitlumajang.com/ranu-darungan-permata-tersembunyi-di-kaki-gunung-semeru/4692',
    map: 'https://maps.app.goo.gl/426BpNpnKXuZtqRW6',
    photoCredit: 'elysabethangeliaglory / Visit Lumajang',
    operator: 'Balai Besar Taman Nasional Bromo Tengger Semeru',
    access: 'Dari jalan utama Pronojiwo, menuju Dusun Darungan. Sebelum berangkat, tanyakan kepada petugas taman nasional titik awal jalur yang dibuka dan prosedur masuk.'
  },
  'gunung-wayang': {
    name: 'Gunung Wayang', kind: 'Bukit panorama',
    address: 'Kajarkuning, Sumberwuluh, Candipuro, Lumajang',
    source: 'https://www.visitlumajang.com/hiking-gunung-wayang-lumajang-serunya-jalan-kaki-sambil-mengintip-keindahan-semeru/1812/0',
    map: 'https://maps.app.goo.gl/3BGGFccz2FHcuhVJ6',
    photoCredit: 'Visit Lumajang/dna',
    access: 'Dari Sumberwuluh, ikuti jalan menuju Gunung Sawur. Pintu jalur Gunung Wayang berada di samping menara sebelum puncak Sawur.'
  },
  'pura-mandara-giri': {
    name: 'Pura Mandara Giri Semeru Agung', kind: 'Pura Hindu',
    address: 'Jl. Serma Dohir, Sumberagung, Senduro, Lumajang',
    source: 'https://visitlumajang.com/pura-mandhara-giri-semeru-agung-kebanggaan-spiritual-lumajang/5264',
    map: 'https://maps.app.goo.gl/LhEjcCZ8qiLXaE8G9',
    photoCredit: 'Visit Lumajang',
    access: 'Dari pusat Senduro, arahkan kendaraan ke Jalan Serma Dohir di Sumberagung. Mulai di gerbang utama dan tanyakan batas area yang dapat dikunjungi.'
  },
  'coban-sriti': {
    name: 'Coban Sriti', kind: 'Air terjun',
    address: 'Dusun Jogokereng, Tamanayu, Pronojiwo, Lumajang',
    source: 'https://visitlumajang.com/pesona-air-terjun-coban-sriti-yang-memukau-di-lumajang/5276',
    map: 'https://www.google.com/maps/search/?api=1&query=Jogokereng%2C%20Tamanayu%2C%20Pronojiwo%2C%20Lumajang',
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
  'ranu-darungan': {
    lead: 'Ranu Darungan, atau Linggo Rekisi, adalah danau berhutan di Pronojiwo yang menjadi tujuan pengamatan burung dan anggrek.',
    visit: 'Siapkan teropong dan pilih kunjungan dengan izin pengelola. Orchidarium yang diresmikan pada 2022 mendukung konservasi dan penelitian anggrek di kawasan ini.',
    route: 'Mulai di Dusun Darungan. Ikuti jalur yang ditunjukkan petugas menuju titik pengamatan dan tepi danau, lalu kembali lewat jalur yang dibuka.',
    photo: 'Gunakan titik pengamatan yang disediakan untuk memotret burung tanpa mendekat. Dari jalur tepi danau, bingkai permukaan air dengan lereng berhutan.',
    question: 'Apa yang dapat diamati di Orchidarium?',
    answer: 'Orchidarium digunakan untuk budidaya dan penelitian anggrek. Tanyakan kepada petugas bagian yang dapat dilihat pengunjung.',
    related: ['sumber-telu', 'ranu-regulo', 'obyek-dekat']
  },
  'gunung-wayang': {
    lead: 'Gunung Wayang di Candipuro menawarkan pandangan ke Semeru dari bukit yang dicapai dengan berjalan kaki dari pintu dekat Gunung Sawur.',
    visit: 'Pilih waktu saat langit cerah. Visit Lumajang memperkirakan jalan kaki ke puncak sekitar 20 menit. Siapkan air, alas kaki yang mencengkeram dan waktu turun sebelum gelap.',
    route: 'Cari pintu Gunung Wayang di samping menara, tanyakan kondisi jalur di loket, lalu ikuti jalur perbukitan menuju titik pandang.',
    photo: 'Dari titik pandang, masukkan punggung bukit ke bagian depan foto dan arahkan kamera ke Semeru ketika awan menipis.',
    question: 'Apakah jalur dimulai di pos pengamatan Semeru?',
    answer: 'Patokan jalannya Gunung Sawur. Awal jalur Gunung Wayang berada di samping menara sebelum puncak Sawur.',
    related: ['tirtosari-view', 'tirtowono', 'obyek-dekat']
  },
  'pura-mandara-giri': {
    lead: 'Pura Mandara Giri Semeru Agung adalah tempat ibadah Hindu di Senduro. Gerbang bata merah dan susunan pelatarannya memperlihatkan pertemuan unsur arsitektur Jawa dan Bali.',
    visit: 'Kenakan pakaian sopan dan hormati arahan petugas. Saat piodalan atau upacara lain, kosongkan jalur prosesi dan tanyakan apakah kunjungan umum diizinkan.',
    route: 'Amati gerbang Candi Waringin Lawang dari halaman depan. Jika diizinkan, lanjutkan ke madya mandala; akses ke utama mandala mengikuti aturan pura.',
    photo: 'Foto gerbang dari pelataran luar untuk menangkap susunan bata. Minta izin sebelum memotret umat atau kegiatan ritual.',
    question: 'Mengapa pura ini penting bagi umat Hindu?',
    answer: 'Pura ini menjadi tempat ibadah bersama bagi umat dari Jawa dan Bali, termasuk pada upacara piodalan dan rangkaian ritual besar.',
    related: ['air-terjun-manggisan', 'ranu-regulo', 'obyek-dekat']
  },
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

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Satu-satunya tempat untuk mengatur domain produksi.
// Domain sudah aktif, sehingga diisi agar tag canonical, URL Open Graph absolut,
// dan sitemap ikut dihasilkan (penting untuk konsolidasi http/https di Google).
const SITE = 'https://tsewuwaterfall.com';

export default defineConfig({
  site: SITE || undefined,
  output: 'static',
  // Sitemap aktif hanya bila SITE terisi (sekarang aktif).
  // Halaman legal (privasi/cookie/syarat) di-noindex dan dikecualikan dari sitemap
  // agar bobot indeks terkonsolidasi ke halaman panduan.
  integrations: SITE
    ? [sitemap({
        filter: (page) =>
          !/\/(kebijakan-privasi|pengaturan-cookie|syarat-layanan)\/?$/.test(page)
      })]
    : [],
  vite: {
    plugins: [tailwindcss()]
  }
});

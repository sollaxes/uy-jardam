import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// PWA: the plugin generates the service worker (offline cache)
// and the web app manifest (name, icons, colors) at build time.
export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Үй-Жардам — помощь при авариях дома',
        short_name: 'Үй-Жардам',
        description: 'Что делать в первые минуты аварии дома и куда звонить в Бишкеке.',
        lang: 'ru',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#d32f2f',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        // Cache all app files so SOS instructions open without internet
        globPatterns: ['**/*.{js,css,html,svg,png}']
      }
    })
  ]
})

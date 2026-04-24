import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      devOptions: {
        enabled: true
      },
      registerType: 'autoUpdate',

      includeAssets: [
        'icons/192.png',
        'icons/512.png',
        'icons/mainIcon.ico'
      ],

      manifest: {
        id: '/elpriser-app',
        name: 'ElPriser',
        short_name: 'ElPriser',
        description: 'Elpriser i Danmark',
        theme_color: '#201E1E',
        background_color: '#201E1E',
        display: 'standalone',
        start_url: '/?source=pwa',
        scope: '/',
        icons: [
          {
            src: '/icons/192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/icons/512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },

      workbox: {
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/www\.elprisenligenu\.dk\/api\/v1\/prices/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24
              }
            }
          }
        ]
      }
    })
  ]
})
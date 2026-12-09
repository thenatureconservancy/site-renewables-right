import { fileURLToPath, URL } from 'node:url'
import mkcert from 'vite-plugin-mkcert'
import { quasar } from '@quasar/vite-plugin'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  base: '/cleanenergycompass/',
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('arcgis-') || tag.startsWith('calcite-'),
        },
      },
    }),
    quasar(),
    mkcert(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  define: {
    'process.env': {},
  },
   build: {
    outDir: "../site-renewables-right-dist",
    // outDir: 'C:\Users\melanie.bruce\Documents\GitHub\palau-aquaculture-dist', // <-- Change your folder name here
    emptyOutDir: true, // Optional: Cleans the folder before each build
  },
})

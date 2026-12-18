import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Split the animation libraries into their own cacheable files so the
      // page's own code can change without re-downloading them. The server
      // build is a single bundle and needs no splitting.
      output: isSsrBuild
        ? undefined
        : {
            manualChunks(id) {
              if (!id.includes('node_modules')) return undefined
              if (id.includes('gsap')) return 'vendor-gsap'
              if (id.includes('motion') || id.includes('framer')) return 'vendor-motion'
              if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler')) return 'vendor-react'
              return undefined
            },
          },
    },
  },
}))

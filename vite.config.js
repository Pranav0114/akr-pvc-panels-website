import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei'],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react':  ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-three':  ['three', '@react-three/fiber', '@react-three/drei'],
          'vendor-icons':  ['lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
})

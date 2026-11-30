import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/expense-tracker-hackathon/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});

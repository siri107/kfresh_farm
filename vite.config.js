import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/kfresh_farm/',
  plugins: [react()],
});

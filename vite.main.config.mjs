import { defineConfig } from 'vite';

// https://vitejs.dev/config
export default defineConfig({
  build: {
    rollupOptions: {
      // Keep the native module in node_modules so its binding resolves from there.
      external: ['better-sqlite3'],
    },
  },
});

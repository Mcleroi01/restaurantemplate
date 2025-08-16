import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current directory.
  const env = loadEnv(mode, process.cwd(), '');
  
  // Define the WebSocket token with a fallback
  const wsToken = env.VITE_WS_TOKEN || 'development_token';
  
  return {
    plugins: [react()],
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    define: {
      // Make the WebSocket token available globally
      __WS_TOKEN__: JSON.stringify(wsToken),
      'process.env': {}
    },
    server: {
      host: 'localhost',
      port: 5173,
      strictPort: true,
      hmr: {
        protocol: 'ws',
        host: 'localhost',
        port: 5173,
      },
    },
    preview: {
      port: 5173,
      strictPort: true,
    },
  };
});

import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, (process as any).cwd(), '');
  return {
    plugins: [react()],
    define: {
      // Dit zorgt ervoor dat process.env.API_KEY werkt zoals in de preview omgeving
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    }
  };
});
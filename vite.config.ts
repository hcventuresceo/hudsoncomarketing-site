import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { POST } from './api/checkout';

function localCheckoutApi(): Plugin {
  return {
    name: 'local-checkout-api',
    configureServer(server) {
      server.middlewares.use('/api/checkout', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ code: 'METHOD_NOT_ALLOWED', message: 'Use POST.' }));
          return;
        }

        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(Buffer.from(chunk));
        const request = new Request('http://localhost/api/checkout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            origin: typeof req.headers.origin === 'string' ? req.headers.origin : 'http://localhost:3000',
            host: typeof req.headers.host === 'string' ? req.headers.host : 'localhost:3000',
          },
          body: Buffer.concat(chunks),
        });
        const response = await POST(request);
        res.statusCode = response.status;
        res.setHeader('Content-Type', 'application/json');
        res.end(await response.text());
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localCheckoutApi()],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'esnext',
    outDir: 'dist',
  },
  server: {
    port: 3000,
    host: true,
  },
  appType: 'spa',
});

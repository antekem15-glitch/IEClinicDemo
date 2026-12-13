import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Local Vite dev middleware so POST /api/lead-capture works seamlessly during `npm run dev`
 * while production deploys use the Vercel serverless function at /api/lead-capture.js.
 */
function localLeadApiPlugin() {
  return {
    name: 'local-lead-capture-api',
    configureServer(server) {
      server.middlewares.use('/api/lead-capture', async (req, res, next) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed.' }));
          return;
        }
        try {
          const chunks = [];
          for await (const chunk of req) {
            chunks.push(chunk);
          }
          const rawBody = Buffer.concat(chunks).toString('utf8');
          const body = rawBody ? JSON.parse(rawBody) : {};
          const { handleLeadCapture } = await import('./api/lead-capture.js');
          const result = await handleLeadCapture({
            headers: req.headers,
            body,
          });
          res.statusCode = result.status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(result.payload));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error:
                'We could not process your request automatically. Please phone our Merrion Square reception on +353 1 555 0162.',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localLeadApiPlugin()],
  build: {
    target: ['chrome111', 'edge111', 'firefox128', 'safari16.4'],
    cssCodeSplit: false,
    sourcemap: false,
  },
});

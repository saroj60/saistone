import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const distDir = path.join(__dirname, 'dist');
const indexHtml = path.join(distDir, 'index.html');

app.disable('x-powered-by');
app.use(express.json({ limit: '5mb' }));

// Health check for Hostinger / cloud monitors
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'sai-stone-hr-consultancy',
    distReady: fs.existsSync(indexHtml),
    node: process.version,
    timestamp: new Date().toISOString(),
  });
});

if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      maxAge: '7d',
      index: false,
    })
  );
}

// React Router SPA fallback
app.get('*', (_req, res) => {
  if (fs.existsSync(indexHtml)) {
    return res.sendFile(indexHtml);
  }
  return res
    .status(200)
    .send(
      '<!doctype html><html><body style="font-family:sans-serif;padding:40px"><h1>SAI STONE Node.js Server is Running</h1><p>Build output <code>dist/index.html</code> not found yet. Run <code>npm run build</code> in Hostinger build settings and redeploy.</p></body></html>'
    );
});

app.listen(PORT, () => {
  console.log(`SAI STONE HR Consultancy Node.js server listening on port ${PORT}`);
});

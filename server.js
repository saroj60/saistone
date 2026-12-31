import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const distDir = path.join(__dirname, 'dist');

app.disable('x-powered-by');
app.use(express.json({ limit: '5mb' }));

// Health check for Hostinger / cloud monitors
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'sai-stone-hr-consultancy', timestamp: new Date().toISOString() });
});

// Serve built React static assets
app.use(
  express.static(distDir, {
    maxAge: '7d',
    index: false,
  })
);

// React Router SPA fallback (serves index.html for all client routes)
app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`SAI STONE HR Consultancy running on port ${PORT}`);
});

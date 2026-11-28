import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const siteDir = path.join(__dirname, 'site');
const adminDir = path.join(__dirname, 'admin');
const assetsDir = path.join(__dirname, 'public', 'assets');

app.get('/firebase-applet-config.json', (_req, res) => {
  res.sendFile(path.join(__dirname, 'firebase-applet-config.json'));
});

app.use('/assets', express.static(assetsDir));
app.use('/site', express.static(siteDir, { extensions: ['html'] }));
app.get('/admin', (_req, res) => {
  res.sendFile(path.join(adminDir, 'index.html'));
});
app.use('/admin', express.static(adminDir, { extensions: ['html'], redirect: false }));
app.use('/', express.static(siteDir, { extensions: ['html'] }));

app.use((_req, res) => {
  res.sendFile(path.join(siteDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`7GATES server listening on http://${HOST}:${PORT}`);
});

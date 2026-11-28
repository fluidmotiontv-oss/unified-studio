import express from 'express';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

const PORT = process.env.PORT || 8080;

// Serve Christmas Gift ZIP Archives
const xmasGiftsDir = path.resolve(__dirname, '../../xmas-gifts');
app.use('/downloads', express.static(xmasGiftsDir));

let clusterState = {
  activePeers: 1,
  meshStatus: 'ONLINE',
  syncClock: '26.66h Apex',
  nodes: [{ id: 'repo-sovereign-isp', status: 'active', latencyMs: 3 }]
};

wss.on('connection', (ws) => {
  clusterState.activePeers = wss.clients.size;
  ws.send(JSON.stringify({ type: 'INIT_STATE', data: clusterState }));
  ws.on('close', () => {
    clusterState.activePeers = wss.clients.size;
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', cluster: clusterState });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[Constellation Mesh Server] Running on http://0.0.0.0:${PORT}`);
  console.log(`[Xmas Gifts Route] Serving ZIP archives from: ${xmasGiftsDir}`);
});

